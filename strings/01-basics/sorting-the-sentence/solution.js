function sortSentence(s) {
  const result = [];
  for (const word of s.split(' ')) result[Number(word.slice(-1)) - 1] = word.slice(0, -1);
  return result.join(' ');
}

module.exports = { sortSentence };
