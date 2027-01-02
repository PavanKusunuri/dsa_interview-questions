function minReverseOperations(n, p, banned, k) {
  const result = new Array(n).fill(-1);
  result[p] = 0;
  const following = Array.from({ length: n + 2 }, (_, i) => i);
  const find = (x) => {
    while (following[x] !== x) {
      following[x] = following[following[x]];
      x = following[x];
    }
    return x;
  };
  for (const b of [...banned, p]) following[b] = b + 2;
  const queue = [p];
  for (const i of queue) {
    const low = Math.max(i - k + 1, k - 1 - i);
    const high = Math.min(i + k - 1, 2 * n - k - 1 - i);
    for (let j = find(low); j <= high; j = find(j + 2)) {
      result[j] = result[i] + 1;
      queue.push(j);
      following[j] = j + 2;
    }
  }
  return result;
}

module.exports = { minReverseOperations };
