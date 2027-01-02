function partitionArray(nums, k) {
  let groups = 0;
  let low = -Infinity;
  for (const x of [...nums].sort((a, b) => a - b)) {
    if (x - low > k) {
      groups++;
      low = x;
    }
  }
  return groups;
}

module.exports = { partitionArray };
