function findTheArrayConcVal(nums) {
  let total = 0;
  let i = 0;
  let j = nums.length - 1;
  for (; i < j; i++, j--) total += Number(`${nums[i]}${nums[j]}`);
  return total + (i === j ? nums[i] : 0);
}

module.exports = { findTheArrayConcVal };
