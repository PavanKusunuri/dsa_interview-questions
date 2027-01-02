function phonePrefix(numbers) {
  const ordered = [...numbers].sort();
  return ordered.every((a, i) => i + 1 === ordered.length || !ordered[i + 1].startsWith(a));
}

module.exports = { phonePrefix };
