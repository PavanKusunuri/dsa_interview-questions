function findKDistantIndices(nums, key, k) {
  const result = [];
  nums.forEach((x, i) => {
    if (x !== key) return;
    let j = Math.max(i - k, result.length ? result[result.length - 1] + 1 : 0);
    for (; j <= Math.min(nums.length - 1, i + k); j++) result.push(j);
  });
  return result;
}

module.exports = { findKDistantIndices };
