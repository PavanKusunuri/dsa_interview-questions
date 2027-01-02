function minLength(s, numOps) {
  const runs = [];
  for (let i = 0; i < s.length; i++) {
    if (i && s[i] === s[i - 1]) runs[runs.length - 1]++;
    else runs.push(1);
  }
  const fits = (size) => {
    if (size === 1) {
      const wrong = [...s].filter((c, i) => Number(c) !== i % 2).length;
      return Math.min(wrong, s.length - wrong) <= numOps;
    }
    return runs.reduce((total, r) => total + Math.floor(r / (size + 1)), 0) <= numOps;
  };
  let low = 1;
  let high = s.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (fits(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minLength };
