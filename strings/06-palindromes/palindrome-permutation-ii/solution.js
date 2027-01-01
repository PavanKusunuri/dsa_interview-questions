function generatePalindromes(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  const odd = [...count].filter(([, n]) => n % 2);
  if (odd.length > 1) return [];
  const middle = odd.length ? odd[0][0] : '';
  const half = new Map([...count].map(([c, n]) => [c, Math.floor(n / 2)]));
  const size = Math.floor(s.length / 2);
  const result = [];
  const path = [];
  const backtrack = () => {
    if (path.length === size) {
      result.push(path.join('') + middle + [...path].reverse().join(''));
      return;
    }
    for (const [c, n] of half) {
      if (!n) continue;
      half.set(c, n - 1);
      path.push(c);
      backtrack();
      path.pop();
      half.set(c, n);
    }
  };
  backtrack();
  return result;
}

module.exports = { generatePalindromes };
