function maxPartitionFactor(points) {
  const n = points.length;
  if (n === 2) return 0;
  const distance = points.map(([a, b]) => points.map(([c, d]) => Math.abs(a - c) + Math.abs(b - d)));
  const twoColourable = (limit) => {
    const colour = new Array(n).fill(0);
    for (let start = 0; start < n; start++) {
      if (colour[start]) continue;
      colour[start] = 1;
      const stack = [start];
      while (stack.length) {
        const i = stack.pop();
        for (let j = 0; j < n; j++) {
          if (j === i || distance[i][j] >= limit) continue;
          if (!colour[j]) {
            colour[j] = -colour[i];
            stack.push(j);
          } else if (colour[j] === colour[i]) return false;
        }
      }
    }
    return true;
  };
  const values = [...new Set(distance.flatMap((row, i) => row.slice(i + 1)))].sort((a, b) => a - b);
  let low = 0;
  let high = values.length - 1;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (twoColourable(values[mid])) low = mid;
    else high = mid - 1;
  }
  return values[low];
}

module.exports = { maxPartitionFactor };
