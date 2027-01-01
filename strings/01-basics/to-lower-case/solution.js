function toLowerCase(s) {
  let result = '';
  for (const c of s) {
    result += c >= 'A' && c <= 'Z' ? String.fromCharCode(c.charCodeAt(0) + 32) : c;
  }
  return result;
}

module.exports = { toLowerCase };
