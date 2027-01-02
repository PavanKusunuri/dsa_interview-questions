function maximumSum(arr) {
  let kept = -Infinity;
  let dropped = -Infinity;
  let best = -Infinity;
  for (const x of arr) {
    [kept, dropped] = [Math.max(kept + x, x), Math.max(dropped + x, kept)];
    best = Math.max(best, kept, dropped);
  }
  return best;
}

module.exports = { maximumSum };
