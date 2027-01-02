function minSwap(nums1, nums2) {
  let keep = 0;
  let swap = 1;
  for (let i = 1; i < nums1.length; i++) {
    const [a, b, c, d] = [nums1[i - 1], nums2[i - 1], nums1[i], nums2[i]];
    let nextKeep = Infinity;
    let nextSwap = Infinity;
    if (c > a && d > b) [nextKeep, nextSwap] = [keep, swap + 1];
    if (c > b && d > a) [nextKeep, nextSwap] = [Math.min(nextKeep, swap), Math.min(nextSwap, keep + 1)];
    [keep, swap] = [nextKeep, nextSwap];
  }
  return Math.min(keep, swap);
}

module.exports = { minSwap };
