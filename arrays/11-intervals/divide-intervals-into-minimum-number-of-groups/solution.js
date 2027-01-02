function minGroups(intervals) {
  const starts = intervals.map(([a]) => a).sort((a, b) => a - b);
  const ends = intervals.map(([, b]) => b).sort((a, b) => a - b);
  let groups = 0;
  let done = 0;
  for (const s of starts) {
    if (s > ends[done]) done++;
    else groups++;
  }
  return groups;
}

module.exports = { minGroups };
