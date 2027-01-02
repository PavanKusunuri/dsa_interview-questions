function minDays(bloomDay, m, k) {
  if (m * k > bloomDay.length) return -1;
  const bouquets = (day) => {
    let made = 0;
    let run = 0;
    for (const b of bloomDay) {
      run = b <= day ? run + 1 : 0;
      if (run === k) {
        made++;
        run = 0;
      }
    }
    return made;
  };
  let low = Math.min(...bloomDay);
  let high = Math.max(...bloomDay);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (bouquets(mid) >= m) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minDays };
