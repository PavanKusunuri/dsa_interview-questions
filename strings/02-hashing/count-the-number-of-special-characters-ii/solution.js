function numberOfSpecialCharsOrdered(word) {
  return [...'abcdefghijklmnopqrstuvwxyz'].filter((c) => {
    const lower = word.lastIndexOf(c);
    const upper = word.indexOf(c.toUpperCase());
    return lower >= 0 && upper > lower;
  }).length;
}

module.exports = { numberOfSpecialCharsOrdered };
