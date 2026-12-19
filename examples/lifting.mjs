// Each call uses one unit of weight. Only completed sets belong in the input.
function validateSet(set) {
  if (!Number.isFinite(set?.weight) || set.weight < 0) {
    throw new RangeError('Weight must be a finite, nonnegative number.');
  }
  if (!Number.isSafeInteger(set.reps) || set.reps < 1) {
    throw new RangeError('Reps must be a positive integer.');
  }
}

export function workoutVolume(sets) {
  let volume = 0;
  for (const set of sets) {
    validateSet(set);
    volume += set.weight * set.reps;
  }
  return volume;
}

// Compare one exercise at a time, with the oldest set first.
export function heaviestSet(sets) {
  let best = null;
  for (const set of sets) {
    validateSet(set);
    if (best === null || set.weight > best.weight ||
        (set.weight === best.weight && set.reps > best.reps)) {
      best = set;
    }
  }
  return best;
}
