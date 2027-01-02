function numTimesAllBlue(flips) {
  let top = 0;
  return flips.filter((x, i) => (top = Math.max(top, x)) === i + 1).length;
}

module.exports = { numTimesAllBlue };
