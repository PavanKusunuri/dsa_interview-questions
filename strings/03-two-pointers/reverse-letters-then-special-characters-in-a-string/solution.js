function reverseByType(s) {
  const isLetter = (c) => c >= 'a' && c <= 'z';
  const letters = [...s].filter(isLetter);
  const others = [...s].filter((c) => !isLetter(c));
  return [...s].map((c) => (isLetter(c) ? letters.pop() : others.pop())).join('');
}

module.exports = { reverseByType };
