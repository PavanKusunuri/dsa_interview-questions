function wordsTyping(sentence, rows, cols) {
  const text = sentence.join(' ') + ' ';
  const n = text.length;
  let position = 0;
  for (let r = 0; r < rows; r++) {
    position += cols;
    if (text[position % n] === ' ') position++;
    else {
      while (position > 0 && text[(position - 1) % n] !== ' ') position--;
    }
  }
  return Math.floor(position / n);
}

module.exports = { wordsTyping };
