function reformatTheString(s) {
  const letters = s.match(/[a-z]/g) ?? [];
  const digits = s.match(/\d/g) ?? [];
  if (Math.abs(letters.length - digits.length) > 1) return '';
  const [first, second] = letters.length >= digits.length ? [letters, digits] : [digits, letters];
  return first.map((c, i) => c + (second[i] ?? '')).join('');
}

module.exports = { reformatTheString };
