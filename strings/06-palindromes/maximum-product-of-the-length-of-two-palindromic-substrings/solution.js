function maxProductTwoPalindromes(s) {
  const n = s.length;
  const radius = new Array(n).fill(0);
  for (let i = 0, left = 0, right = -1; i < n; i++) {
    let r = i <= right ? Math.min(radius[left + right - i], right - i) : 0;
    while (i - r - 1 >= 0 && i + r + 1 < n && s[i - r - 1] === s[i + r + 1]) r++;
    radius[i] = r;
    if (i + r > right) {
      left = i - r;
      right = i + r;
    }
  }
  const bestUpTo = (radii) => {
    const ends = new Array(n).fill(1);
    radii.forEach((r, i) => (ends[i + r] = Math.max(ends[i + r], 2 * r + 1)));
    for (let j = n - 2; j >= 0; j--) ends[j] = Math.max(ends[j], ends[j + 1] - 2);
    for (let j = 1; j < n; j++) ends[j] = Math.max(ends[j], ends[j - 1]);
    return ends;
  };
  const before = bestUpTo(radius);
  const after = bestUpTo([...radius].reverse()).reverse();
  let best = 0;
  for (let i = 0; i + 1 < n; i++) best = Math.max(best, before[i] * after[i + 1]);
  return best;
}

module.exports = { maxProductTwoPalindromes };
