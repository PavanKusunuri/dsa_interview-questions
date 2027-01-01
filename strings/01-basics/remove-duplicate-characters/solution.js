function removeDuplicates(s) {
  return [...new Set(s)].join('');
}

module.exports = { removeDuplicates };
