function shortestToChar(s, c) {
  const result = new Array(s.length).fill(s.length);
  let last = -Infinity;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === c) last = i;
    result[i] = Math.min(result[i], i - last);
  }
  last = Infinity;
  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] === c) last = i;
    result[i] = Math.min(result[i], last - i);
  }
  return result;
}

module.exports = { shortestToChar };
