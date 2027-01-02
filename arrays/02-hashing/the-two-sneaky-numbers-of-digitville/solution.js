function getSneakyNumbers(nums) {
  const seen = new Set();
  const twice = [];
  for (const x of nums) {
    if (seen.has(x)) twice.push(x);
    seen.add(x);
  }
  return twice.sort((a, b) => a - b);
}

module.exports = { getSneakyNumbers };
