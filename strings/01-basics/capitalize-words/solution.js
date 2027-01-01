function capitalizeWords(s) {
  return s.replace(/(^| )([a-z])/g, (_, space, letter) => space + letter.toUpperCase());
}

module.exports = { capitalizeWords };
