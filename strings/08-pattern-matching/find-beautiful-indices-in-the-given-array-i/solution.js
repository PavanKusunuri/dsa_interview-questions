function beautifulIndicesSmall(s, a, b, k) {
  const find = (word) => {
    const found = [];
    for (let i = s.indexOf(word); i >= 0; i = s.indexOf(word, i + 1)) found.push(i);
    return found;
  };
  const others = find(b);
  return find(a).filter((i) => others.some((j) => Math.abs(i - j) <= k));
}

module.exports = { beautifulIndicesSmall };
