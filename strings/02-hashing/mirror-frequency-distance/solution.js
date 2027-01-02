function mirrorFrequency(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  const mirror = (c) => (c >= '0' && c <= '9' ? String(9 - Number(c)) : String.fromCharCode(219 - c.charCodeAt(0)));
  const pairs = new Set([...count.keys()].map((c) => (c < mirror(c) ? c : mirror(c))));
  return [...pairs].reduce((t, c) => t + Math.abs((count.get(c) ?? 0) - (count.get(mirror(c)) ?? 0)), 0);
}

module.exports = { mirrorFrequency };
