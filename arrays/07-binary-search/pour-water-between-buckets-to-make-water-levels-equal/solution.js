function equalizeWater(buckets, loss) {
  const keep = (100 - loss) / 100;
  let low = 0;
  let high = buckets.reduce((a, b) => Math.max(a, b));
  while (high - low > 1e-7) {
    const mid = (low + high) / 2;
    let surplus = 0;
    let deficit = 0;
    for (const x of buckets) {
      if (x > mid) surplus += x - mid;
      else deficit += mid - x;
    }
    if (surplus * keep >= deficit) low = mid;
    else high = mid;
  }
  return low;
}

module.exports = { equalizeWater };
