function letterCasePermutation(s) {
  let result = [''];
  for (const c of s) {
    const options = [...new Set([c.toLowerCase(), c.toUpperCase()])];
    result = result.flatMap((prefix) => options.map((x) => prefix + x));
  }
  return result;
}

module.exports = { letterCasePermutation };
