function uniqueMorseRepresentations(words) {
  const codes = [
    '.-', '-...', '-.-.', '-..', '.', '..-.', '--.', '....', '..', '.---', '-.-', '.-..', '--',
    '-.', '---', '.--.', '--.-', '.-.', '...', '-', '..-', '...-', '.--', '-..-', '-.--', '--..',
  ];
  return new Set(words.map((w) => [...w].map((c) => codes[c.charCodeAt(0) - 97]).join(''))).size;
}

module.exports = { uniqueMorseRepresentations };
