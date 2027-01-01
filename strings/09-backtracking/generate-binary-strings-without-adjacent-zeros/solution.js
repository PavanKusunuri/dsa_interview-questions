function validStrings(n) {
  let words = ['0', '1'];
  for (let i = 1; i < n; i++) {
    words = words.flatMap((w) => (w.endsWith('0') ? [w + '1'] : [w + '0', w + '1']));
  }
  return words;
}

module.exports = { validStrings };
