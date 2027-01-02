function minNumberOfSeconds(mountainHeight, workerTimes) {
  let low = 1;
  let high = (workerTimes.reduce((a, b) => Math.min(a, b)) * mountainHeight * (mountainHeight + 1)) / 2;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let done = 0;
    for (const t of workerTimes) {
      const q = Math.floor(mid / t);
      let x = Math.floor((Math.sqrt(1 + 8 * q) - 1) / 2);
      if ((x * (x + 1)) / 2 > q) x--;
      done += x;
      if (done >= mountainHeight) break;
    }
    if (done >= mountainHeight) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minNumberOfSeconds };
