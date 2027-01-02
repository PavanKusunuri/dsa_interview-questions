function kthLuckyNumber(k) {
  return (k + 1).toString(2).slice(1).replace(/0/g, '4').replace(/1/g, '7');
}

module.exports = { kthLuckyNumber };
