function zSearch(text, pattern) {
  const s = `${pattern}\0${text}`;
  const z = new Array(s.length).fill(0);
  let left = 0;
  let right = 0;
  for (let i = 1; i < s.length; i++) {
    if (i < right) z[i] = Math.min(right - i, z[i - left]);
    while (i + z[i] < s.length && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] > right) {
      left = i;
      right = i + z[i];
    }
  }
  const m = pattern.length;
  const result = [];
  for (let i = m + 1; i < s.length; i++) {
    if (m && z[i] === m) result.push(i - m - 1);
  }
  return result;
}

module.exports = { zSearch };
