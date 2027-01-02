function goodTriplets(nums1, nums2) {
  const n = nums1.length;
  const position = new Array(n);
  nums2.forEach((v, i) => (position[v] = i));
  const tree = new Array(n + 1).fill(0);
  let total = 0;
  nums1.forEach((v, i) => {
    const p = position[v];
    let smaller = 0;
    for (let j = p; j > 0; j &= j - 1) smaller += tree[j];
    total += smaller * (n - 1 - p - (i - smaller));
    for (let j = p + 1; j <= n; j += j & -j) tree[j]++;
  });
  return total;
}

module.exports = { goodTriplets };
