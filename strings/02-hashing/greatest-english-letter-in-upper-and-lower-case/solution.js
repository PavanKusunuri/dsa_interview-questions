function greatestLetter(s) {
  const seen = new Set(s);
  for (let code = 90; code >= 65; code--) {
    const c = String.fromCharCode(code);
    if (seen.has(c) && seen.has(c.toLowerCase())) return c;
  }
  return '';
}

module.exports = { greatestLetter };
