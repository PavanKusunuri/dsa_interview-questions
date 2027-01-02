function longestRepeatingSubstring(s) {
  const repeats = (size) => {
    const seen = new Set();
    for (let i = 0; i + size <= s.length; i++) {
      const part = s.slice(i, i + size);
      if (seen.has(part)) return true;
      seen.add(part);
    }
    return false;
  };
  let low = 0;
  let high = s.length - 1;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (repeats(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { longestRepeatingSubstring };
