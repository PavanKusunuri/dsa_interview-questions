function countWays(ranges) {
  let ways = 1;
  let end = -1;
  for (const [start, stop] of [...ranges].sort((a, b) => a[0] - b[0])) {
    if (start > end) ways = (ways * 2) % 1000000007;
    end = Math.max(end, stop);
  }
  return ways;
}

module.exports = { countWays };
