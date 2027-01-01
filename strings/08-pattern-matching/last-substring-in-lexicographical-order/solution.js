function lastSubstring(s) {
  let i = 0;
  let j = 1;
  let k = 0;
  while (j + k < s.length) {
    if (s[i + k] === s[j + k]) {
      k++;
      continue;
    }
    if (s[i + k] < s[j + k]) {
      i = Math.max(j, i + k + 1);
      j = i + 1;
    } else j += k + 1;
    k = 0;
  }
  return s.slice(i);
}

module.exports = { lastSubstring };
