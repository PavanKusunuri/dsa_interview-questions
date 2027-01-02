function minPenalty(period, lights, arrivalTime) {
  const green = lights.reduce((a, b) => Math.max(a, b));
  return arrivalTime.reduce((worst, t) => {
    const r = t % period;
    return r < green ? worst : Math.max(worst, period - r);
  }, 0);
}

module.exports = { minPenalty };
