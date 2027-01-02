function doesValidArrayExist(derived) {
  return derived.reduce((a, b) => a ^ b, 0) === 0;
}

module.exports = { doesValidArrayExist };
