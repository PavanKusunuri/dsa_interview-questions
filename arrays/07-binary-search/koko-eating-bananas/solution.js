function minEatingSpeed(piles, h) {
  let low = 1;
  let high = Math.max(...piles);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (piles.reduce((t, p) => t + Math.ceil(p / mid), 0) <= h) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minEatingSpeed };
