function minimumTime(jobs, workers) {
  const a = [...jobs].sort((x, y) => x - y);
  const b = [...workers].sort((x, y) => x - y);
  return a.reduce((worst, job, i) => Math.max(worst, Math.ceil(job / b[i])), 0);
}

module.exports = { minimumTime };
