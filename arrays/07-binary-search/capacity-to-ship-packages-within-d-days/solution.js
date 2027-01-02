function shipWithinDays(weights, days) {
  const needed = (capacity) => {
    let count = 1;
    let load = 0;
    for (const w of weights) {
      if (load + w > capacity) {
        count++;
        load = 0;
      }
      load += w;
    }
    return count;
  };
  let low = Math.max(...weights);
  let high = weights.reduce((a, b) => a + b, 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (needed(mid) <= days) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { shipWithinDays };
