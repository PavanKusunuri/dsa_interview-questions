function minSpeedOnTime(dist, hour) {
  if (hour <= dist.length - 1) return -1;
  let low = 1;
  let high = 10000000;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let time = dist[dist.length - 1] / mid;
    for (let i = 0; i < dist.length - 1; i++) time += Math.ceil(dist[i] / mid);
    if (time <= hour + 1e-9) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minSpeedOnTime };
