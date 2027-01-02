function maximumSum(nums) {
  const groups = [[], [], []];
  for (const x of [...nums].sort((a, b) => b - a)) if (groups[x % 3].length < 3) groups[x % 3].push(x);
  const options = [0];
  for (const g of groups) if (g.length === 3) options.push(g[0] + g[1] + g[2]);
  if (groups.every((g) => g.length)) options.push(groups[0][0] + groups[1][0] + groups[2][0]);
  return Math.max(...options);
}

module.exports = { maximumSum };
