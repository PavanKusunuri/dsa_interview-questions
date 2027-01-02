function maxSameLengthRuns(s) {
  const count = new Map();
  for (const run of s.match(/(.)\1*/g)) count.set(run.length, (count.get(run.length) ?? 0) + 1);
  return Math.max(...count.values());
}

module.exports = { maxSameLengthRuns };
