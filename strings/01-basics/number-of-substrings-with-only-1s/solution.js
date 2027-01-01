function numSub(s) {
  let run = 0;
  let total = 0;
  for (const c of s) {
    run = c === '1' ? run + 1 : 0;
    total = (total + run) % 1000000007;
  }
  return total;
}

module.exports = { numSub };
