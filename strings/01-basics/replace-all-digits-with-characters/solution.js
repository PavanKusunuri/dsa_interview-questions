function replaceDigits(s) {
  return [...s]
    .map((c, i) => (i % 2 ? String.fromCharCode(s.charCodeAt(i - 1) + Number(c)) : c))
    .join('');
}

module.exports = { replaceDigits };
