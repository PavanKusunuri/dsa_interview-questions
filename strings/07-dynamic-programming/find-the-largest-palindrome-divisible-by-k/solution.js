function largestKPalindrome(n, k) {
  const half = Math.ceil(n / 2);
  const power = new Array(n).fill(1 % k);
  for (let i = 1; i < n; i++) power[i] = (power[i - 1] * 10) % k;
  const weight = [];
  for (let i = 0; i < half; i++) weight.push((power[i] + (i !== n - 1 - i ? power[n - 1 - i] : 0)) % k);
  const reach = Array.from({ length: half + 1 }, () => new Set());
  reach[half].add(0);
  for (let i = half - 1; i >= 0; i--) {
    for (const r of reach[i + 1]) for (let d = 0; d < 10; d++) reach[i].add((r + d * weight[i]) % k);
  }
  const digits = [];
  let current = 0;
  for (let i = 0; i < half; i++) {
    for (let d = 9; d >= 0; d--) {
      const next = (current + d * weight[i]) % k;
      if (reach[i + 1].has((k - next) % k)) {
        digits.push(d);
        current = next;
        break;
      }
    }
  }
  return digits.join('') + digits.slice(0, Math.floor(n / 2)).reverse().join('');
}

module.exports = { largestKPalindrome };
