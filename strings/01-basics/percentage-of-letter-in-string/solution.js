function percentageLetter(s, letter) {
  return Math.floor(((s.split(letter).length - 1) * 100) / s.length);
}

module.exports = { percentageLetter };
