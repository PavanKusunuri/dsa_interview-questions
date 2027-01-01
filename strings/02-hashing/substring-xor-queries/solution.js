function substringXorQueries(s, queries) {
  const seen = new Map();
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '0') {
      if (!seen.has(0)) seen.set(0, [i, i]);
      continue;
    }
    let value = 0;
    for (let j = i; j < Math.min(i + 30, s.length); j++) {
      value = value * 2 + Number(s[j]);
      const current = seen.get(value);
      if (!current || j - i < current[1] - current[0]) seen.set(value, [i, j]);
    }
  }
  return queries.map(([a, b]) => seen.get((a ^ b) >>> 0) ?? [-1, -1]);
}

module.exports = { substringXorQueries };
