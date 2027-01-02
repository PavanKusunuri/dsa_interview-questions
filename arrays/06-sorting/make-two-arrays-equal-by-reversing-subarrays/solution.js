function canBeEqual(target, arr) {
  const sorted = (list) => [...list].sort((a, b) => a - b).join();
  return sorted(target) === sorted(arr);
}

module.exports = { canBeEqual };
