function canConvert(str1, str2) {
  if (str1 === str2) return true;
  const mapping = new Map();
  for (let i = 0; i < str1.length; i++) {
    const a = str1[i];
    if (mapping.has(a) && mapping.get(a) !== str2[i]) return false;
    mapping.set(a, str2[i]);
  }
  return new Set(str2).size < 26;
}

module.exports = { canConvert };
