function minimumTime(time, totalTrips) {
  let low = 1;
  let high = time.reduce((a, b) => Math.min(a, b)) * totalTrips;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let trips = 0;
    for (const t of time) {
      trips += Math.floor(mid / t);
      if (trips >= totalTrips) break;
    }
    if (trips >= totalTrips) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minimumTime };
