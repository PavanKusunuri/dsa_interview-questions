function minimumFinishTime(tires, changeTime, numLaps) {
  const stint = new Array(numLaps + 1).fill(Infinity);
  for (const [f, r] of tires) {
    let lap = f;
    let total = 0;
    for (let x = 1; x <= numLaps && lap <= f + changeTime; x++) {
      total += lap;
      stint[x] = Math.min(stint[x], total);
      lap *= r;
    }
  }
  const best = new Array(numLaps + 1).fill(Infinity);
  best[0] = 0;
  for (let laps = 1; laps <= numLaps; laps++) {
    for (let x = 1; x <= laps; x++) best[laps] = Math.min(best[laps], best[laps - x] + stint[x] + changeTime);
  }
  return best[numLaps] - changeTime;
}

module.exports = { minimumFinishTime };
