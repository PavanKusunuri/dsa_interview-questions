function minimumOR(grid) {
  let allowed = (1 << 17) - 1;
  for (let bit = 16; bit >= 0; bit--) {
    const trial = allowed ^ (1 << bit);
    if (grid.every((row) => row.some((x) => (x | trial) === trial))) allowed = trial;
  }
  return allowed;
}

module.exports = { minimumOR };
