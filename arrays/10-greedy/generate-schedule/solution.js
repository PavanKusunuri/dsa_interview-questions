function generateSchedule(n) {
  if (n < 5) return [];
  const left = new Array(n).fill(2 * (n - 1));
  const waiting = [];
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b) waiting.push([a, b]);
  const result = [];
  let last = [-1, -1];
  while (waiting.length) {
    let best = -1;
    let pick = 0;
    waiting.forEach(([a, b], i) => {
      if (left[a] + left[b] > best && !last.includes(a) && !last.includes(b)) {
        best = left[a] + left[b];
        pick = i;
      }
    });
    [last] = waiting.splice(pick, 1);
    result.push(last);
    left[last[0]]--;
    left[last[1]]--;
  }
  return result;
}

module.exports = { generateSchedule };
