function sumImbalanceNumbers(nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    const seen = new Array(nums.length + 2).fill(0);
    let blocks = 0;
    for (let j = i; j < nums.length; j++) {
      const x = nums[j];
      if (!seen[x]) {
        blocks += 1 - seen[x - 1] - seen[x + 1];
        seen[x] = 1;
      }
      total += blocks - 1;
    }
  }
  return total;
}

module.exports = { sumImbalanceNumbers };
