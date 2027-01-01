function minValidStringsLarge(words, target) {
  const mod = 2147483647;
  const times = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  const bases = [131542, 524287];
  const longest = Math.max(...words.map((w) => w.length));
  const seen = Array.from({ length: longest + 1 }, () => new Set());
  for (const word of words) {
    let h = [0, 0];
    for (let i = 0; i < word.length; i++) {
      const code = word.charCodeAt(i);
      h = h.map((v, b) => (times(v, bases[b]) + code) % mod);
      seen[i + 1].add(`${h[0]},${h[1]}`);
    }
  }
  const n = target.length;
  const tables = bases.map((base) => {
    const prefix = [0];
    const power = [1];
    for (let i = 0; i < n; i++) {
      prefix.push((times(prefix[i], base) + target.charCodeAt(i)) % mod);
      power.push(times(power[i], base));
    }
    return { prefix, power };
  });
  const key = (end, length) =>
    tables.map(({ prefix, power }) => (prefix[end] - times(prefix[end - length], power[length]) + mod) % mod).join(',');
  const dp = new Array(n + 1).fill(0);
  let length = 0;
  for (let end = 1; end <= n; end++) {
    length = Math.min(length + 1, longest, end);
    while (length && !seen[length].has(key(end, length))) length--;
    if (!length) return -1;
    dp[end] = dp[end - length] + 1;
  }
  return dp[n];
}

module.exports = { minValidStringsLarge };
