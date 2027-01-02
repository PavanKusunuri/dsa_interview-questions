function sortableIntegers(nums) {
  const n = nums.length;
  const ordered = [...nums].sort((a, b) => a - b);
  const rotation = (a, b) => {
    const fail = new Array(a.length).fill(0);
    for (let i = 1, k = 0; i < a.length; i++) {
      while (k && a[i] !== a[k]) k = fail[k - 1];
      if (a[i] === a[k]) k++;
      fail[i] = k;
    }
    for (let i = 0, k = 0; i < 2 * a.length - 1; i++) {
      const x = b[i % a.length];
      while (k && x !== a[k]) k = fail[k - 1];
      if (x === a[k]) k++;
      if (k === a.length) return true;
    }
    return false;
  };
  let total = 0;
  for (let size = 1; size <= n; size++) {
    if (n % size) continue;
    let works = true;
    for (let i = 0; works && i < n; i += size) works = rotation(ordered.slice(i, i + size), nums.slice(i, i + size));
    if (works) total += size;
  }
  return total;
}

module.exports = { sortableIntegers };
