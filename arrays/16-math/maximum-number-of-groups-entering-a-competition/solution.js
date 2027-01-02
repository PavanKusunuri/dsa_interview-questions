function maximumGroups(grades) {
  return Math.floor((Math.sqrt(8 * grades.length + 1) - 1) / 2);
}

module.exports = { maximumGroups };
