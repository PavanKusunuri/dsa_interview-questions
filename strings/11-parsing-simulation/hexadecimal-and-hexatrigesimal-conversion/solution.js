function concatHex36(n) {
  return ((n * n).toString(16) + (n ** 3).toString(36)).toUpperCase();
}

module.exports = { concatHex36 };
