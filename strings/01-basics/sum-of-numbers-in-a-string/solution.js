function sumNumbers(s) {
  return (s.match(/\d+/g) ?? []).reduce((sum, n) => sum + Number(n), 0);
}

module.exports = { sumNumbers };
