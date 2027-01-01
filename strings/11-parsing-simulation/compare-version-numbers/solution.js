function compareVersion(version1, version2) {
  const a = version1.split('.');
  const b = version2.split('.');
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const diff = Number(a[i] ?? 0) - Number(b[i] ?? 0);
    if (diff) return Math.sign(diff);
  }
  return 0;
}

module.exports = { compareVersion };
