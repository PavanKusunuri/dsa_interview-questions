function caesarCipher(s, k) {
  return s.replace(/[a-z]/gi, (c) => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((((c.charCodeAt(0) - base + k) % 26) + 26) % 26) + base);
  });
}

module.exports = { caesarCipher };
