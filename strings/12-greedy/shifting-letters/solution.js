function shiftingLetters(s, shifts) {
  const result = s.split('');
  let total = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    total = (total + shifts[i]) % 26;
    result[i] = String.fromCharCode(((s.charCodeAt(i) - 97 + total) % 26) + 97);
  }
  return result.join('');
}

module.exports = { shiftingLetters };
