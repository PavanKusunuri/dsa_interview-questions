function minCut(s) {
  const n = s.length;
  const cuts = Array.from({ length: n + 1 }, (_, i) => i - 1);
  for (let center = 0; center < 2 * n - 1; center++) {
    let left = Math.floor(center / 2);
    let right = Math.ceil(center / 2);
    while (left >= 0 && right < n && s[left] === s[right]) {
      cuts[right + 1] = Math.min(cuts[right + 1], cuts[left] + 1);
      left--;
      right++;
    }
  }
  return Math.max(cuts[n], 0);
}

module.exports = { minCut };
