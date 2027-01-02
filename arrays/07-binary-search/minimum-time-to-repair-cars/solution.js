function repairCars(ranks, cars) {
  let low = 1;
  let high = ranks.reduce((a, b) => Math.min(a, b)) * cars * cars;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let done = 0;
    for (const r of ranks) done += Math.floor(Math.sqrt(mid / r));
    if (done >= cars) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { repairCars };
