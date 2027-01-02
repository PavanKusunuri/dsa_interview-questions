function minmaxGasDist(stations, k) {
  let low = 0;
  let high = stations[stations.length - 1] - stations[0];
  while (high - low > 1e-7) {
    const mid = (low + high) / 2;
    let needed = 0;
    for (let i = 1; i < stations.length; i++) needed += Math.ceil((stations[i] - stations[i - 1]) / mid) - 1;
    if (needed <= k) high = mid;
    else low = mid;
  }
  return high;
}

module.exports = { minmaxGasDist };
