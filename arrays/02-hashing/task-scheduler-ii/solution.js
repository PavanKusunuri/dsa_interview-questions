function taskSchedulerII(tasks, space) {
  const ready = new Map();
  let day = 0;
  for (const t of tasks) {
    day = Math.max(day + 1, ready.get(t) ?? 0);
    ready.set(t, day + space + 1);
  }
  return day;
}

module.exports = { taskSchedulerII };
