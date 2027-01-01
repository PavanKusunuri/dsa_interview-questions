function isPossibleToRearrange(s, t, k) {
  const size = s.length / k;
  const blocks = (x) => {
    const out = [];
    for (let i = 0; i < x.length; i += size) out.push(x.slice(i, i + size));
    return out.sort().join(',');
  };
  return blocks(s) === blocks(t);
}

module.exports = { isPossibleToRearrange };
