function checkDistances(s, distance) {
  const first = new Map();
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (!first.has(c)) first.set(c, i);
    else if (i - first.get(c) - 1 !== distance[c.charCodeAt(0) - 97]) return false;
  }
  return true;
}

module.exports = { checkDistances };
