function rob(nums) {
  const line = (houses) => {
    let twoBack = 0;
    let oneBack = 0;
    for (const x of houses) [twoBack, oneBack] = [oneBack, Math.max(oneBack, twoBack + x)];
    return oneBack;
  };
  return nums.length === 1 ? nums[0] : Math.max(line(nums.slice(1)), line(nums.slice(0, -1)));
}

module.exports = { rob };
