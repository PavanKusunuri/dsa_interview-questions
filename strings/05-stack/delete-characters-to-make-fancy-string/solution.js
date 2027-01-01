function makeFancyString(s) {
  return s.replace(/(.)\1{2,}/g, '$1$1');
}

module.exports = { makeFancyString };
