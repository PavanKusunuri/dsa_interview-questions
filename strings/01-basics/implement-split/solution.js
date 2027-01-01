function split(s, separator) {
  const parts = [];
  let start = 0;
  let i = 0;
  while (i <= s.length - separator.length) {
    if (s.startsWith(separator, i)) {
      parts.push(s.slice(start, i));
      i += separator.length;
      start = i;
    } else i++;
  }
  parts.push(s.slice(start));
  return parts;
}

module.exports = { split };
