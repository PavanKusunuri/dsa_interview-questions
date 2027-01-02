function minProcessingTime(processorTime, tasks) {
  const starts = [...processorTime].sort((a, b) => a - b);
  const longest = [...tasks].sort((a, b) => b - a);
  return starts.reduce((worst, p, i) => Math.max(worst, p + longest[4 * i]), 0);
}

module.exports = { minProcessingTime };
