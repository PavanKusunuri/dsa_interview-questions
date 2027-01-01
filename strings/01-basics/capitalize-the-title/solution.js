function capitalizeTitle(title) {
  return title
    .toLowerCase()
    .split(' ')
    .map((w) => (w.length <= 2 ? w : w[0].toUpperCase() + w.slice(1)))
    .join(' ');
}

module.exports = { capitalizeTitle };
