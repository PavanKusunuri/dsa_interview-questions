function isDecomposable(s) {
  const remainders = s.match(/(.)\1*/g).map((run) => run.length % 3);
  return !remainders.includes(1) && remainders.filter((r) => r === 2).length === 1;
}

module.exports = { isDecomposable };
