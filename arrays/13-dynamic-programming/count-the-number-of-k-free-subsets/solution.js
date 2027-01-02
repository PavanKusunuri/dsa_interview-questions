function countTheNumOfKFreeSubsets(nums, k) {
  const present = new Set(nums);
  let total = 1;
  for (let x of nums) {
    if (present.has(x - k)) continue;
    let without = 1;
    let taken = 0;
    for (; present.has(x); x += k) [without, taken] = [without + taken, without];
    total *= without + taken;
  }
  return total;
}

module.exports = { countTheNumOfKFreeSubsets };
