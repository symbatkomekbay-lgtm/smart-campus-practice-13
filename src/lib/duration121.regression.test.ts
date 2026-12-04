import { describe, expect, it } from 'vitest';
import { checkAvailability, MAX_DURATION, type Room } from './availability';
import { sampleRoom } from './sampleRoom';

/** Issue #2 — regression tests for the 121-minute validation message. */
const at = (h: number, m = 0) => h * 60 + m;
const check = (room: Room, currentTime: number, start: number, end: number) =>
  checkAvailability(room, { currentTime, start, end });
const openRoom: Room = { ...sampleRoom, bookings: sampleRoom.bookings.map((b) => ({ ...b })) };
const NOW = at(8);

describe('Issue #2: duration boundaries (AC2, AC6)', () => {
  it('0 minutes is rejected with an ordering message', () => {
    expect(check(openRoom, NOW, at(14), at(14)).reasons).toEqual([
      'Start time must be earlier than end time.',
    ]);
  });

  it(`exactly ${MAX_DURATION} minutes on a free slot is available`, () => {
    const r = check(openRoom, NOW, at(20, 0), at(22, 0));
    expect(r.decision).toBe('available');
    expect(r.reasons).toEqual([]);
  });

  it('121 minutes gives the improved message with the latest valid end time', () => {
    expect(check(openRoom, NOW, at(20, 0), at(22, 1)).reasons).toEqual([
      'Requested duration is 121 min, which is 1 min over the 120-min limit. Choose an end time no later than 22:00.',
    ]);
  });
});

describe('Issue #2: behaviour that must not change', () => {
  it('overlap is still unavailable (AC3)', () => {
    expect(check(openRoom, NOW, at(10, 30), at(11, 30)).decision).toBe('unavailable');
  });

  it('blocked room is still unavailable (AC4)', () => {
    const blocked = { ...openRoom, blocked: true, blockReason: 'Maintenance' };
    expect(check(blocked, NOW, at(17), at(18)).decision).toBe('unavailable');
  });

  it('adjacent interval (touching endpoints) is still available', () => {
    expect(check(openRoom, NOW, at(11), at(11, 30)).decision).toBe('available');
  });

  it('existing bookings are unchanged after checks (AC5)', () => {
    const snapshot = structuredClone(sampleRoom);
    check(sampleRoom, NOW, at(20), at(22, 1));
    check(sampleRoom, NOW, at(10, 30), at(11, 30));
    expect(sampleRoom).toEqual(snapshot);
  });
});
