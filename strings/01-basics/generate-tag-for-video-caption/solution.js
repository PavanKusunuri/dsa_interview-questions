function generateTag(caption) {
  const words = caption
    .split(' ')
    .map((w) => w.replace(/[^a-z]/gi, '').toLowerCase())
    .filter(Boolean);
  return ('#' + words.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join('')).slice(0, 100);
}

module.exports = { generateTag };
