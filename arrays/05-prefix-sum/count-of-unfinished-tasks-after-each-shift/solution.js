// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function countTasks(tasks, shifts) {
  const doneAt = [];
  let total = 0;
  for (const t of tasks) doneAt.push((total += t));
  let progress = 0;
  return shifts.map((shift) => {
    progress += shift;
    if (progress < total) return tasks.length - upperBound(doneAt, progress);
    progress = 0;
    return 0;
  });
}

module.exports = { countTasks };
