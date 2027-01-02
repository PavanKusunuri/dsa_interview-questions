function limitOccurrences(nums, k) {
  const result = [];
  for (const x of nums) if (result[result.length - k] !== x) result.push(x);
  return result;
}

module.exports = { limitOccurrences };
