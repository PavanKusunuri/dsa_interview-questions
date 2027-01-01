function palindromePairs(words) {
  const reverse = (s) => [...s].reverse().join('');
  const isPalindrome = (s) => s === reverse(s);
  const index = new Map(words.map((w, i) => [w, i]));
  const result = [];
  words.forEach((word, i) => {
    for (let cut = 0; cut <= word.length; cut++) {
      const prefix = word.slice(0, cut);
      const suffix = word.slice(cut);
      if (isPalindrome(prefix)) {
        const j = index.get(reverse(suffix));
        if (j !== undefined && j !== i) result.push([j, i]);
      }
      if (suffix && isPalindrome(suffix)) {
        const j = index.get(reverse(prefix));
        if (j !== undefined && j !== i) result.push([i, j]);
      }
    }
  });
  return result;
}

module.exports = { palindromePairs };
