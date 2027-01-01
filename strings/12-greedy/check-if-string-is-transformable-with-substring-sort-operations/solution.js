function isTransformable(s, t) {
  const queues = Array.from({ length: 10 }, () => []);
  const head = new Array(10).fill(0);
  for (let i = 0; i < s.length; i++) queues[Number(s[i])].push(i);
  for (const c of t) {
    const d = Number(c);
    if (head[d] === queues[d].length) return false;
    for (let x = 0; x < d; x++) {
      if (head[x] < queues[x].length && queues[x][head[x]] < queues[d][head[d]]) return false;
    }
    head[d]++;
  }
  return true;
}

module.exports = { isTransformable };
