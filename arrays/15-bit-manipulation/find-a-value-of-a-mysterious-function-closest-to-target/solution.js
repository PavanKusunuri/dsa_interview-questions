function closestToTarget(arr, target) {
  let ending = new Set();
  let best = Infinity;
  for (const x of arr) {
    const following = new Set([x]);
    for (const v of ending) following.add(v & x);
    ending = following;
    for (const v of ending) best = Math.min(best, Math.abs(v - target));
  }
  return best;
}

module.exports = { closestToTarget };
