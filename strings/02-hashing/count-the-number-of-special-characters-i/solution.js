function numberOfSpecialChars(word) {
  const seen = new Set(word);
  return [...'abcdefghijklmnopqrstuvwxyz'].filter((c) => seen.has(c) && seen.has(c.toUpperCase())).length;
}

module.exports = { numberOfSpecialChars };
