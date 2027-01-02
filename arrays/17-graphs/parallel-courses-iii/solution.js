function minimumTime(n, relations, time) {
  const following = Array.from({ length: n }, () => []);
  const waiting = new Array(n).fill(0);
  for (const [a, b] of relations) {
    following[a - 1].push(b - 1);
    waiting[b - 1]++;
  }
  const ready = [];
  for (let i = 0; i < n; i++) if (!waiting[i]) ready.push(i);
  const finish = [...time];
  for (const course of ready) {
    for (const other of following[course]) {
      finish[other] = Math.max(finish[other], finish[course] + time[other]);
      if (!--waiting[other]) ready.push(other);
    }
  }
  return finish.reduce((a, b) => Math.max(a, b));
}

module.exports = { minimumTime };
