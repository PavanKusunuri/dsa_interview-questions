function maxNumberOfBalloons(text) {
  const need = { b: 1, a: 1, l: 2, o: 2, n: 1 };
  return Math.min(
    ...Object.entries(need).map(([c, n]) => Math.floor((text.split(c).length - 1) / n))
  );
}

module.exports = { maxNumberOfBalloons };
