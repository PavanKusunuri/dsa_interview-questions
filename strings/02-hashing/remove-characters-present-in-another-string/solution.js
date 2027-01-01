function removeChars(s, banned) {
  const blocked = new Set(banned);
  return [...s].filter((c) => !blocked.has(c)).join('');
}

module.exports = { removeChars };
