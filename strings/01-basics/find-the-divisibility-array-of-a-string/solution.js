function divisibilityArray(word, m) {
  let remainder = 0;
  return [...word].map((c) => {
    remainder = (remainder * 10 + Number(c)) % m;
    return remainder === 0 ? 1 : 0;
  });
}

module.exports = { divisibilityArray };
