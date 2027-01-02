function encodeNumber(num) {
  return (num + 1).toString(2).slice(1);
}

module.exports = { encodeNumber };
