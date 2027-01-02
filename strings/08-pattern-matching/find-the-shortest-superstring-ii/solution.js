function shortestSuperstring(s1, s2) {
  const join = (a, b) => {
    if (a.includes(b)) return a;
    let k = Math.min(a.length, b.length);
    while (!a.endsWith(b.slice(0, k))) k--;
    return a + b.slice(k);
  };
  const first = join(s1, s2);
  const second = join(s2, s1);
  return first.length <= second.length ? first : second;
}

module.exports = { shortestSuperstring };
