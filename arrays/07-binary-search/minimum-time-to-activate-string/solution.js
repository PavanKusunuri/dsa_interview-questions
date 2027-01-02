function minTime(s, order, k) {
  const n = s.length;
  const total = (n * (n + 1)) / 2;
  if (total < k) return -1;
  const active = (t) => {
    const starred = new Array(n).fill(false);
    for (let i = 0; i <= t; i++) starred[order[i]] = true;
    let run = 0;
    let clean = 0;
    for (const star of starred) {
      run = star ? 0 : run + 1;
      clean += run;
    }
    return total - clean >= k;
  };
  let low = 0;
  let high = n - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (active(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minTime };
