function numberOfAlternatingGroups(colors) {
  const n = colors.length;
  return colors.filter((c, i) => c !== colors[(i + n - 1) % n] && c !== colors[(i + 1) % n]).length;
}

module.exports = { numberOfAlternatingGroups };
