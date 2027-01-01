function licenseKeyFormatting(s, k) {
  const chars = s.replace(/-/g, '').toUpperCase();
  const first = chars.length % k || k;
  const groups = [chars.slice(0, first)];
  for (let i = first; i < chars.length; i += k) groups.push(chars.slice(i, i + k));
  return groups.join('-');
}

module.exports = { licenseKeyFormatting };
