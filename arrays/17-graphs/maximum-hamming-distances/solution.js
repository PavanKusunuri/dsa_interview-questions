function maxHammingDistances(nums, m) {
  const distance = new Array(1 << m).fill(-1);
  const queue = [];
  for (const x of nums) {
    if (distance[x] >= 0) continue;
    distance[x] = 0;
    queue.push(x);
  }
  for (const x of queue) {
    for (let bit = 0; bit < m; bit++) {
      const y = x ^ (1 << bit);
      if (distance[y] >= 0) continue;
      distance[y] = distance[x] + 1;
      queue.push(y);
    }
  }
  const full = (1 << m) - 1;
  return nums.map((x) => m - distance[x ^ full]);
}

module.exports = { maxHammingDistances };
