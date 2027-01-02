function generateValidStrings(n, k) {
  const result = [];
  const build = (prefix, budget) => {
    const i = prefix.length;
    if (i === n) {
      result.push(prefix);
      return;
    }
    build(prefix + '0', budget);
    if (!prefix.endsWith('1') && i <= budget) build(prefix + '1', budget - i);
  };
  build('', k);
  return result;
}

module.exports = { generateValidStrings };
