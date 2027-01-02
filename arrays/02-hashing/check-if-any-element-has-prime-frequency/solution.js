function checkPrimeFrequency(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  return [...count.values()].some((c) => {
    for (let d = 2; d * d <= c; d++) if (c % d === 0) return false;
    return c > 1;
  });
}

module.exports = { checkPrimeFrequency };
