function cheapestJump(coins, maxJump) {
  const n = coins.length;
  const cost = new Array(n).fill(Infinity);
  const following = new Array(n).fill(-1);
  if (coins[n - 1] >= 0) cost[n - 1] = coins[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    if (coins[i] < 0) continue;
    for (let j = i + 1; j < Math.min(n, i + maxJump + 1); j++) {
      if (coins[i] + cost[j] < cost[i]) {
        cost[i] = coins[i] + cost[j];
        following[i] = j;
      }
    }
  }
  if (cost[0] === Infinity) return [];
  const path = [0];
  while (path[path.length - 1] !== n - 1) path.push(following[path[path.length - 1]]);
  return path.map((i) => i + 1);
}

module.exports = { cheapestJump };
