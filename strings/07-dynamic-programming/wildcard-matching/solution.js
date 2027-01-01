function isWildcardMatch(s, p) {
  let i = 0;
  let j = 0;
  let star = -1;
  let mark = 0;
  while (i < s.length) {
    if (j < p.length && (p[j] === s[i] || p[j] === '?')) {
      i++;
      j++;
    } else if (p[j] === '*') {
      star = j++;
      mark = i;
    } else if (star >= 0) {
      i = ++mark;
      j = star + 1;
    } else return false;
  }
  while (p[j] === '*') j++;
  return j === p.length;
}

module.exports = { isWildcardMatch };
