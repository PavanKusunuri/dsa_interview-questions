function sortPeople(names, heights) {
  return names
    .map((name, i) => [heights[i], name])
    .sort((a, b) => b[0] - a[0])
    .map(([, name]) => name);
}

module.exports = { sortPeople };
