function halvesAreAlike(s) {
  const count = (t) => (t.match(/[aeiou]/gi) ?? []).length;
  return count(s.slice(0, s.length / 2)) === count(s.slice(s.length / 2));
}

module.exports = { halvesAreAlike };
