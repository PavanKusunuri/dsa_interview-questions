function thousandSeparator(n) {
  return String(n).replace(/\B(?=(\d{3})+$)/g, '.');
}

module.exports = { thousandSeparator };
