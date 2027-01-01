function findReplaceString(s, indices, sources, targets) {
  const matches = new Map();
  indices.forEach((i, k) => {
    if (s.startsWith(sources[k], i)) matches.set(i, k);
  });
  let result = '';
  for (let i = 0; i < s.length; ) {
    const k = matches.get(i);
    if (k === undefined) result += s[i++];
    else {
      result += targets[k];
      i += sources[k].length;
    }
  }
  return result;
}

module.exports = { findReplaceString };
