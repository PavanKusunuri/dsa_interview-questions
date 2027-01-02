function eliminateMaximum(dist, speed) {
  const arrivals = dist.map((d, i) => Math.ceil(d / speed[i])).sort((a, b) => a - b);
  const late = arrivals.findIndex((arrival, minute) => arrival <= minute);
  return late < 0 ? dist.length : late;
}

module.exports = { eliminateMaximum };
