function minFlips(target) {
  let current = '0';
  let flips = 0;
  for (const c of target) {
    if (c !== current) {
      current = c;
      flips++;
    }
  }
  return flips;
}

module.exports = { minFlips };
