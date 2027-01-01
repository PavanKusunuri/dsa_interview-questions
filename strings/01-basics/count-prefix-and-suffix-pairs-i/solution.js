function countPrefixSuffixPairsSmall(words) {
  let total = 0;
  for (let j = 1; j < words.length; j++) {
    for (let i = 0; i < j; i++) {
      if (words[j].startsWith(words[i]) && words[j].endsWith(words[i])) total++;
    }
  }
  return total;
}

module.exports = { countPrefixSuffixPairsSmall };
