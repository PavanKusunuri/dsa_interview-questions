function maximumTastiness(price, k) {
  const p = [...price].sort((a, b) => a - b);
  const fits = (gap) => {
    let count = 1;
    let last = p[0];
    for (const x of p) {
      if (x - last >= gap) {
        count++;
        last = x;
      }
    }
    return count >= k;
  };
  let low = 0;
  let high = p[p.length - 1] - p[0];
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (fits(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maximumTastiness };
