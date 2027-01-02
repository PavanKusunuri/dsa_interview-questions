function uniqueXorTriplets(nums) {
  const n = nums.length;
  return n < 3 ? n : 1 << n.toString(2).length;
}

module.exports = { uniqueXorTriplets };
