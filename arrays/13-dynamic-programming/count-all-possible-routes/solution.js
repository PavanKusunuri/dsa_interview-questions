function countRoutes(locations, start, finish, fuel) {
  const n = locations.length;
  const ways = Array.from({ length: n }, (_, i) => new Array(fuel + 1).fill(i === finish ? 1 : 0));
  for (let f = 1; f <= fuel; f++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const cost = Math.abs(locations[i] - locations[j]);
        if (i !== j && cost <= f) ways[i][f] = (ways[i][f] + ways[j][f - cost]) % 1000000007;
      }
    }
  }
  return ways[start][fuel];
}

module.exports = { countRoutes };
