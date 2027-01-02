function numberOfPairs(nums1, nums2, diff) {
  const size = 60002;
  const tree = new Array(size).fill(0);
  let total = 0;
  nums1.forEach((a, j) => {
    const d = a - nums2[j];
    for (let i = d + diff + 30001; i > 0; i &= i - 1) total += tree[i];
    for (let i = d + 30001; i < size; i += i & -i) tree[i]++;
  });
  return total;
}

module.exports = { numberOfPairs };
