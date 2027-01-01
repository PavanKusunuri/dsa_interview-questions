function isUnique(s) {
  let mask = 0;
  for (let i = 0; i < s.length; i++) {
    const bit = 1 << (s.charCodeAt(i) - 97);
    if (mask & bit) return false;
    mask |= bit;
  }
  return true;
}

module.exports = { isUnique };
