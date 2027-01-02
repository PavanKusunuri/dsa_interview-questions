function minimizeTheDifference(mat, target) {
  let reach = 1n;
  for (const row of mat) {
    let following = 0n;
    for (const v of new Set(row)) following |= reach << BigInt(v);
    reach = following;
  }
  const bits = reach.toString(2);
  let best = Infinity;
  for (let s = 0; s < bits.length; s++) {
    if (bits[bits.length - 1 - s] === '1') best = Math.min(best, Math.abs(s - target));
  }
  return best;
}

module.exports = { minimizeTheDifference };
