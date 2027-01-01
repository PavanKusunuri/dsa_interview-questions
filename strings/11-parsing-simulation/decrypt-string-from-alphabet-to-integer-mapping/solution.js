function freqAlphabets(s) {
  return s.replace(/\d\d#|\d/g, (t) => String.fromCharCode(parseInt(t, 10) + 96));
}

module.exports = { freqAlphabets };
