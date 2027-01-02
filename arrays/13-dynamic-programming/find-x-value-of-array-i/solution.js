function resultArray(nums, k) {
  const result = new Array(k).fill(0);
  let ending = new Array(k).fill(0);
  for (const x of nums) {
    const grown = new Array(k).fill(0);
    grown[x % k] = 1;
    ending.forEach((count, r) => (grown[(r * (x % k)) % k] += count));
    ending = grown;
    ending.forEach((count, r) => (result[r] += count));
  }
  return result;
}

module.exports = { resultArray };
