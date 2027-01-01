function processStr(s, k) {
  const lengths = [];
  let n = 0n;
  for (const c of s) {
    if (c === '*') n = n > 0n ? n - 1n : 0n;
    else if (c === '#') n *= 2n;
    else if (c !== '%') n += 1n;
    lengths.push(n);
  }
  let at = BigInt(k);
  if (at >= n) return '.';
  for (let i = s.length - 1; i >= 0; i--) {
    const c = s[i];
    const length = lengths[i];
    if (c === '#') {
      if (at >= length / 2n) at -= length / 2n;
    } else if (c === '%') at = length - 1n - at;
    else if (c !== '*' && at === length - 1n) return c;
  }
  return '.';
}

module.exports = { processStr };
