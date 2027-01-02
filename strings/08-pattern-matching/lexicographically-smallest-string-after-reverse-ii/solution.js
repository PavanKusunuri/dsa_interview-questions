function smallestAfterReverse(s) {
  const n = s.length;
  const text = s + [...s].reverse().join('');
  const mod = 2147483647;
  const base = 131542;
  const times = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  const prefix = [0];
  const power = [1];
  for (let i = 0; i < text.length; i++) {
    prefix.push((times(prefix[i], base) + text.charCodeAt(i)) % mod);
    power.push(times(power[i], base));
  }
  const piece = (start, length) => (prefix[start + length] - times(prefix[start], power[length]) + mod) % mod;
  const head = ([a, la, b], length) =>
    length <= la ? piece(a, length) : (times(piece(a, la), power[length - la]) + piece(b, length - la)) % mod;
  const letter = ([a, la, b], i) => (i < la ? text[a + i] : text[b + i - la]);
  const smaller = (x, y) => {
    let low = 0;
    let high = n;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (head(x, mid) === head(y, mid)) low = mid;
      else high = mid - 1;
    }
    return low < n && letter(x, low) < letter(y, low);
  };
  let best = [0, n, 0];
  for (let k = 1; k <= n; k++) {
    for (const candidate of [[2 * n - k, k, k], [0, n - k, n]]) if (smaller(candidate, best)) best = candidate;
  }
  const [a, la, b] = best;
  return text.slice(a, a + la) + text.slice(b, b + n - la);
}

module.exports = { smallestAfterReverse };
