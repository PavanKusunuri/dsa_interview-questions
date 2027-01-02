function maxArea(h, w, horizontalCuts, verticalCuts) {
  const widest = (size, cuts) => {
    const s = [0, ...cuts, size].sort((a, b) => a - b);
    let best = 0;
    for (let i = 1; i < s.length; i++) best = Math.max(best, s[i] - s[i - 1]);
    return BigInt(best);
  };
  return Number((widest(h, horizontalCuts) * widest(w, verticalCuts)) % 1000000007n);
}

module.exports = { maxArea };
