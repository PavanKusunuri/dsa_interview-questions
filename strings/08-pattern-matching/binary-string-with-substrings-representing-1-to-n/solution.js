function queryString(s, n) {
  for (let i = n; i > Math.floor(n / 2); i--) {
    if (!s.includes(i.toString(2))) return false;
  }
  return true;
}

module.exports = { queryString };
