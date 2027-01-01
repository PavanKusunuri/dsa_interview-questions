function minAnagramLength(s) {
  const n = s.length;
  for (let size = 1; size < n; size++) {
    if (n % size) continue;
    const first = [...s.slice(0, size)].sort().join('');
    let i = size;
    while (i < n && [...s.slice(i, i + size)].sort().join('') === first) i += size;
    if (i === n) return size;
  }
  return n;
}

module.exports = { minAnagramLength };
