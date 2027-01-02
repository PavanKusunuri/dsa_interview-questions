function findMissingElements(nums) {
  const present = new Set(nums);
  const result = [];
  for (let x = Math.min(...nums); x < Math.max(...nums); x++) if (!present.has(x)) result.push(x);
  return result;
}

module.exports = { findMissingElements };
