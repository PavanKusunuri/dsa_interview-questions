function divideArray(nums) {
  const odd = new Set();
  for (const x of nums) if (!odd.delete(x)) odd.add(x);
  return odd.size === 0;
}

module.exports = { divideArray };
