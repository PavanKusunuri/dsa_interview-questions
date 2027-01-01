function largestEven(s) {
  return s.slice(0, s.lastIndexOf('2') + 1);
}

module.exports = { largestEven };
