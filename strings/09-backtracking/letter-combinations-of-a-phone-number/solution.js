function letterCombinations(digits) {
  if (!digits) return [];
  const keys = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];
  let result = [''];
  for (const digit of digits) {
    result = result.flatMap((prefix) => [...keys[digit]].map((c) => prefix + c));
  }
  return result;
}

module.exports = { letterCombinations };
