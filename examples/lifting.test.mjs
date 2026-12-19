import test from 'node:test';
import assert from 'node:assert/strict';
import { workoutVolume, heaviestSet } from './lifting.mjs';

test('three sets of cable rows in the demo total 1,880 lb', () => {
  const rows = [
    { weight: 70, reps: 10 },
    { weight: 80, reps: 8 },
    { weight: 90, reps: 6 },
  ];
  assert.equal(workoutVolume(rows), 1880);
  assert.deepEqual(heaviestSet(rows), { weight: 90, reps: 6 });
});

test('a new journal has zero volume and no personal best', () => {
  assert.equal(workoutVolume([]), 0);
  assert.equal(heaviestSet([]), null);
});

test('bodyweight movements count only added weight', () => {
  const dips = [{ weight: 0, reps: 12 }, { weight: 7.5, reps: 5 }];
  assert.equal(workoutVolume(dips), 37.5);
  assert.equal(heaviestSet(dips.slice(0, 1)), dips[0]);
});

test('equal weights favor more reps, with an exact tie going to the earlier set', () => {
  const presses = Object.freeze([
    { day: 1, weight: 65, reps: 12 },
    { day: 2, weight: 70, reps: 8 },
    { day: 3, weight: 70, reps: 10 },
    { day: 4, weight: 70, reps: 10 },
  ]);
  assert.equal(heaviestSet(presses).day, 3);
});

test('invalid entries after a valid set fail both calculations', () => {
  for (const invalid of [
    { weight: -5, reps: 1 },
    { weight: Infinity, reps: 1 },
    { weight: '70', reps: 1 },
    { weight: 70, reps: 0 },
    { weight: 70, reps: 1.5 },
    null,
  ]) {
    const sets = [{ weight: 65, reps: 10 }, invalid];
    assert.throws(() => workoutVolume(sets), RangeError);
    assert.throws(() => heaviestSet(sets), RangeError);
  }
});
