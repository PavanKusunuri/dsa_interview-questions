function findThePrefixCommonArray(A, B) {
  const seen = new Set();
  let common = 0;
  return A.map((a, i) => {
    for (const x of [a, B[i]]) {
      if (seen.has(x)) common++;
      seen.add(x);
    }
    return common;
  });
}

module.exports = { findThePrefixCommonArray };
