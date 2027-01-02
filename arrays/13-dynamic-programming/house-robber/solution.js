function rob(nums) {
  let twoBack = 0;
  let oneBack = 0;
  for (const x of nums) [twoBack, oneBack] = [oneBack, Math.max(oneBack, twoBack + x)];
  return oneBack;
}

module.exports = { rob };
