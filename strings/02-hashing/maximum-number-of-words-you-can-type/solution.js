function canBeTypedWords(text, brokenLetters) {
  const broken = new Set(brokenLetters);
  return text.split(' ').filter((w) => ![...w].some((c) => broken.has(c))).length;
}

module.exports = { canBeTypedWords };
