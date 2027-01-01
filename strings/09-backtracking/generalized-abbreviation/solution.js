function generateAbbreviations(word) {
  const result = [];
  const backtrack = (i, current, count) => {
    const suffix = count ? String(count) : '';
    if (i === word.length) {
      result.push(current + suffix);
      return;
    }
    backtrack(i + 1, current, count + 1);
    backtrack(i + 1, current + suffix + word[i], 0);
  };
  backtrack(0, '', 0);
  return result;
}

module.exports = { generateAbbreviations };
