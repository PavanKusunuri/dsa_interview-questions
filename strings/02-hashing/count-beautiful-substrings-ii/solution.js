function beautifulSubstrings(s, k) {
  let half = 1;
  while ((half * half) % k) half++;
  const period = 2 * half;
  const seen = new Map([['0,0', 1]]);
  let balance = 0;
  let total = 0;
  for (let i = 1; i <= s.length; i++) {
    balance += 'aeiou'.includes(s[i - 1]) ? 1 : -1;
    const key = `${balance},${i % period}`;
    total += seen.get(key) ?? 0;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return total;
}

module.exports = { beautifulSubstrings };
