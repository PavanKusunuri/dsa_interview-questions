function hasMatch(s, p) {
  const [left, right] = p.split('*');
  const i = s.indexOf(left);
  return i >= 0 && s.indexOf(right, i + left.length) >= 0;
}

module.exports = { hasMatch };
