function largestVariance(s) {
  const letters = [...new Set(s)];
  let best = 0;
  for (const a of letters) {
    for (const b of letters) {
      if (a === b) continue;
      let anySum = 0;
      let withB = -Infinity;
      for (const c of s) {
        if (c === a) {
          anySum++;
          withB++;
        } else if (c === b) {
          withB = Math.max(anySum - 1, withB - 1, -1);
          anySum = Math.max(anySum - 1, 0);
        }
        best = Math.max(best, withB);
      }
    }
  }
  return best;
}

module.exports = { largestVariance };
