function appendCharacters(s, t) {
  let matched = 0;
  for (const c of s) {
    if (c === t[matched]) matched++;
  }
  return t.length - matched;
}

module.exports = { appendCharacters };
