function maxTaskAssign(tasks, workers, pills, strength) {
  const t = [...tasks].sort((a, b) => a - b);
  const w = [...workers].sort((a, b) => a - b);
  const possible = (k) => {
    const able = [];
    let head = 0;
    let left = pills;
    let i = w.length - 1;
    for (let j = k - 1; j >= 0; j--) {
      while (i >= w.length - k && w[i] + strength >= t[j]) able.push(w[i--]);
      if (head === able.length) return false;
      if (able[head] >= t[j]) head++;
      else if (left) {
        left--;
        able.pop();
      } else return false;
    }
    return true;
  };
  let low = 0;
  let high = Math.min(t.length, w.length);
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (possible(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maxTaskAssign };
