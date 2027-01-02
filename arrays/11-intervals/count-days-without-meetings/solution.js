function countDays(days, meetings) {
  let free = 0;
  let end = 0;
  for (const [start, stop] of [...meetings].sort((a, b) => a[0] - b[0])) {
    free += Math.max(0, start - end - 1);
    end = Math.max(end, stop);
  }
  return free + days - end;
}

module.exports = { countDays };
