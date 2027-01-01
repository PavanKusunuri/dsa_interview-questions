function decodeMessage(key, message) {
  const table = new Map([[' ', ' ']]);
  let next = 97;
  for (const c of key) if (!table.has(c)) table.set(c, String.fromCharCode(next++));
  return [...message].map((c) => table.get(c)).join('');
}

module.exports = { decodeMessage };
