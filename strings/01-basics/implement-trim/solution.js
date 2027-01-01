function trim(s) {
  const spaces = ' \t\n\r\f\v';
  let start = 0;
  let end = s.length;
  while (start < end && spaces.includes(s[start])) start++;
  while (end > start && spaces.includes(s[end - 1])) end--;
  return s.slice(start, end);
}

module.exports = { trim };
