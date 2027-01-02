function getLastMoment(n, left, right) {
  return Math.max(0, ...left, ...right.map((x) => n - x));
}

module.exports = { getLastMoment };
