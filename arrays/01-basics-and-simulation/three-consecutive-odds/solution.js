function threeConsecutiveOdds(arr) {
  let run = 0;
  return arr.some((x) => (run = x % 2 ? run + 1 : 0) === 3);
}

module.exports = { threeConsecutiveOdds };
