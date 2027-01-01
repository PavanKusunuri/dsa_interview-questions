function urlify(chars, trueLength) {
  let write = trueLength;
  for (let i = 0; i < trueLength; i++) if (chars[i] === ' ') write += 2;
  for (let read = trueLength - 1; read >= 0; read--) {
    const piece = chars[read] === ' ' ? '%20' : chars[read];
    for (let k = piece.length - 1; k >= 0; k--) chars[--write] = piece[k];
  }
}

module.exports = { urlify };
