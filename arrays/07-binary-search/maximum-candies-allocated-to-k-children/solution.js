function maximumCandies(candies, k) {
  let low = 0;
  let high = candies.reduce((a, b) => Math.max(a, b), 0);
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (candies.reduce((total, c) => total + Math.floor(c / mid), 0) >= k) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maximumCandies };
