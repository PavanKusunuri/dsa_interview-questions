function leastInterval(tasks, n) {
  const count = {};
  for (const t of tasks) count[t] = (count[t] ?? 0) + 1;
  const values = Object.values(count);
  const most = Math.max(...values);
  const ties = values.filter((c) => c === most).length;
  return Math.max(tasks.length, (most - 1) * (n + 1) + ties);
}

module.exports = { leastInterval };
