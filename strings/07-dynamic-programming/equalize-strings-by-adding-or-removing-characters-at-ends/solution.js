function minOperations(initial, target) {
  let best = 0;
  let previous = new Array(target.length + 1).fill(0);
  for (const c of initial) {
    const current = new Array(target.length + 1).fill(0);
    for (let j = 0; j < target.length; j++) {
      if (c !== target[j]) continue;
      current[j + 1] = previous[j] + 1;
      best = Math.max(best, current[j + 1]);
    }
    previous = current;
  }
  return initial.length + target.length - 2 * best;
}

module.exports = { minOperations };
