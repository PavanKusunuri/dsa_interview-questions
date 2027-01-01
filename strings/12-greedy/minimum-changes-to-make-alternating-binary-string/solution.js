function minOperations(s) {
  let mismatches = 0;
  for (let i = 0; i < s.length; i++) {
    if (Number(s[i]) !== i % 2) mismatches++;
  }
  return Math.min(mismatches, s.length - mismatches);
}

module.exports = { minOperations };
