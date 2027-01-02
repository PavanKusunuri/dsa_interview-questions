function toHexspeak(num) {
  const word = BigInt(num).toString(16).toUpperCase().replace(/0/g, 'O').replace(/1/g, 'I');
  return /^[A-Z]+$/.test(word) ? word : 'ERROR';
}

module.exports = { toHexspeak };
