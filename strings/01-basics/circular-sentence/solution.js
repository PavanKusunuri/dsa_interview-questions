function isCircularSentence(sentence) {
  const words = sentence.split(' ');
  return words.every((w, i) => words[(i + words.length - 1) % words.length].slice(-1) === w[0]);
}

module.exports = { isCircularSentence };
