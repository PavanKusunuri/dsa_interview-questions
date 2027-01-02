function maxDistance(position, m) {
  const spots = [...position].sort((a, b) => a - b);
  const fits = (gap) => {
    let count = 1;
    let last = spots[0];
    for (const p of spots) {
      if (p - last >= gap) {
        count++;
        last = p;
      }
    }
    return count >= m;
  };
  let low = 1;
  let high = spots[spots.length - 1] - spots[0];
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    if (fits(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maxDistance };
