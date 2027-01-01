function makeStringGood(s) {
  const f = new Array(26).fill(0);
  for (const c of s) f[c.charCodeAt(0) - 97]++;
  let best = s.length;
  const most = Math.max(...f);
  for (let target = 1; target <= most; target++) {
    let after2 = 0;
    let after1 = Math.min(f[25], Math.abs(target - f[25]));
    for (let i = 24; i >= 0; i--) {
      let here = Math.min(f[i], Math.abs(target - f[i])) + after1;
      if (f[i + 1] < target) {
        const need = target - f[i + 1];
        const give = f[i] > target ? f[i] - target : f[i];
        here = Math.min(here, Math.max(need, give) + after2);
      }
      after2 = after1;
      after1 = here;
    }
    best = Math.min(best, after1);
  }
  return best;
}

module.exports = { makeStringGood };
