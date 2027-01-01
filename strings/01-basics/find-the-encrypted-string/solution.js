function getEncryptedString(s, k) {
  k %= s.length;
  return s.slice(k) + s.slice(0, k);
}

module.exports = { getEncryptedString };
