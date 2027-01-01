function maximumValue(strs) {
  return Math.max(...strs.map((s) => (/^\d+$/.test(s) ? Number(s) : s.length)));
}

module.exports = { maximumValue };
