function minFlipsMonoIncr(s) {
  let ones = 0;
  let flips = 0;
  for (const c of s) {
    if (c === '1') ones++;
    else flips = Math.min(flips + 1, ones);
  }
  return flips;
}

module.exports = { minFlipsMonoIncr };
