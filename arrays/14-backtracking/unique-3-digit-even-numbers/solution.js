function totalNumbers(digits) {
  const found = new Set();
  digits.forEach((a, i) =>
    digits.forEach((b, j) =>
      digits.forEach((c, k) => {
        if (a && c % 2 === 0 && i !== j && j !== k && i !== k) found.add(100 * a + 10 * b + c);
      }),
    ),
  );
  return found.size;
}

module.exports = { totalNumbers };
