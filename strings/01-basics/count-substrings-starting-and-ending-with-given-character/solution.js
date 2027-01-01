function countSubstringsBounded(s, c) {
  const m = s.split(c).length - 1;
  return (m * (m + 1)) / 2;
}

module.exports = { countSubstringsBounded };
