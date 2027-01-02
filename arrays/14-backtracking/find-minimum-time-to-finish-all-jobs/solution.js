function minimumTimeRequired(jobs, k) {
  const s = [...jobs].sort((a, b) => b - a);
  const fits = (limit) => {
    const loads = new Array(k).fill(0);
    const place = (i) => {
      if (i === s.length) return true;
      const tried = new Set();
      for (let w = 0; w < k; w++) {
        if (tried.has(loads[w]) || loads[w] + s[i] > limit) continue;
        tried.add(loads[w]);
        loads[w] += s[i];
        if (place(i + 1)) return true;
        loads[w] -= s[i];
      }
      return false;
    };
    return place(0);
  };
  let low = s[0];
  let high = s.reduce((a, b) => a + b, 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (fits(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minimumTimeRequired };
