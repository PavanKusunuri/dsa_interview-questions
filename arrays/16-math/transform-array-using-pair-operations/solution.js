function canTransform(source, target) {
  const total = (a) => a.reduce((x, y) => x + y, 0);
  return total(source) === total(target);
}

module.exports = { canTransform };
