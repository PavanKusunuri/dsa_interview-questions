function compressedString(word) {
  return (word.match(/(.)\1{0,8}/g) ?? []).map((run) => run.length + run[0]).join('');
}

module.exports = { compressedString };
