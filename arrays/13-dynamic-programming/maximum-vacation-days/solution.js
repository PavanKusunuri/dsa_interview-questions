function maxVacationDays(flights, days) {
  const n = flights.length;
  let best = [0, ...new Array(n - 1).fill(-Infinity)];
  for (let week = 0; week < days[0].length; week++) {
    best = best.map((_, city) => days[city][week] + Math.max(...best.filter((__, u) => u === city || flights[u][city])));
  }
  return Math.max(...best);
}

module.exports = { maxVacationDays };
