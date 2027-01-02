function employeeFreeTime(schedule) {
  // LeetCode passes Interval objects with .start and .end; the tests pass [start, end] pairs
  const busy = schedule.flat(1).map((i) => (Array.isArray(i) ? i : [i.start, i.end]));
  busy.sort((a, b) => a[0] - b[0]);
  const result = [];
  let reach = busy[0][1];
  for (const [start, end] of busy) {
    if (start > reach) result.push([reach, start]);
    reach = Math.max(reach, end);
  }
  return result;
}

module.exports = { employeeFreeTime };
