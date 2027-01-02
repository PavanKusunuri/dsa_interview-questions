function employeeFreeTime(schedule) {
  // LeetCode passes and expects Interval objects; the tests use [start, end] pairs
  const intervals = schedule.flat(1);
  const objects = !Array.isArray(intervals[0]);
  const busy = intervals.map((i) => (objects ? [i.start, i.end] : i));
  busy.sort((a, b) => a[0] - b[0]);
  const result = [];
  let reach = busy[0][1];
  for (const [start, end] of busy) {
    if (start > reach) result.push([reach, start]);
    reach = Math.max(reach, end);
  }
  return objects ? result.map(([a, b]) => new intervals[0].constructor(a, b)) : result;
}

module.exports = { employeeFreeTime };
