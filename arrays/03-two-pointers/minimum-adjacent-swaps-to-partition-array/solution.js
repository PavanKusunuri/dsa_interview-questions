function minAdjacentSwaps(nums, a, b) {
  let middle = 0;
  let large = 0;
  let total = 0;
  for (const x of nums) {
    if (x < a) total += middle + large;
    else if (x <= b) {
      total += large;
      middle++;
    } else large++;
  }
  return total % 1000000007;
}

module.exports = { minAdjacentSwaps };
