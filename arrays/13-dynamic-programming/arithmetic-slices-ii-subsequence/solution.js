function numberOfArithmeticSlices(nums) {
  const ending = nums.map(() => new Map());
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      const d = nums[i] - nums[j];
      const longer = ending[j].get(d) ?? 0;
      total += longer;
      ending[i].set(d, (ending[i].get(d) ?? 0) + longer + 1);
    }
  }
  return total;
}

module.exports = { numberOfArithmeticSlices };
