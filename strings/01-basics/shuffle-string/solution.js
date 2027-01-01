function restoreString(s, indices) {
  const result = new Array(s.length);
  indices.forEach((target, i) => (result[target] = s[i]));
  return result.join('');
}

module.exports = { restoreString };
