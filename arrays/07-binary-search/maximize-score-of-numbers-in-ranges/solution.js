function maxPossibleScore(start, d) {
  const s = [...start].sort((a, b) => a - b);
  const fits = (gap) => {
    let at = s[0];
    for (let i = 1; i < s.length; i++) {
      at = Math.max(at + gap, s[i]);
      if (at > s[i] + d) return false;
    }
    return true;
  };
  let low = 0;
  let high = Math.floor((s[s.length - 1] + d - s[0]) / (s.length - 1));
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (fits(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maxPossibleScore };
