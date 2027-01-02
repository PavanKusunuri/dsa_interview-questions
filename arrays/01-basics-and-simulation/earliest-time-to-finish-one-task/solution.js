function earliestTime(tasks) {
  return Math.min(...tasks.map(([s, t]) => s + t));
}

module.exports = { earliestTime };
