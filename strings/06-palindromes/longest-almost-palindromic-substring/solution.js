function longestAlmostPalindrome(s) {
  const n = s.length;
  const expand = (left, right) => {
    while (left >= 0 && right < n && s[left] === s[right]) {
      left--;
      right++;
    }
    return [left, right];
  };
  let best = 0;
  for (let centre = 0; centre < 2 * n - 1; centre++) {
    const [left, right] = expand(centre >> 1, (centre + 1) >> 1);
    for (const skipped of [[left - 1, right], [left, right + 1]]) {
      const [a, b] = expand(...skipped);
      best = Math.max(best, Math.min(n, b - a - 1));
    }
  }
  return best;
}

module.exports = { longestAlmostPalindrome };
