function simulationResult(windows, queries) {
  return [...new Set([...queries].reverse().concat(windows))];
}

module.exports = { simulationResult };
