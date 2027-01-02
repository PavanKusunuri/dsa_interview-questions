function countBlocks(nums) {
  // LeetCode passes a BigArray; the tests pass an array
  const plain = Array.isArray(nums);
  const at = plain ? (i) => nums[i] : (i) => nums.at(i);
  const n = plain ? nums.length : Number(nums.size());
  const count = (low, high, first, last) => {
    if (first === last) return 1;
    const mid = Math.floor((low + high) / 2);
    const left = at(mid);
    const right = at(mid + 1);
    return count(low, mid, first, left) + count(mid + 1, high, right, last) - (left === right ? 1 : 0);
  };
  return count(0, n - 1, at(0), at(n - 1));
}

module.exports = { countBlocks };
