function deleteAndEarn(nums) {
  const points = new Array(Math.max(...nums) + 1).fill(0);
  for (const x of nums) points[x] += x;
  let twoBack = 0;
  let oneBack = 0;
  for (const p of points) [twoBack, oneBack] = [oneBack, Math.max(oneBack, twoBack + p)];
  return oneBack;
}

module.exports = { deleteAndEarn };
