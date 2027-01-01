function countMatches(items, ruleKey, ruleValue) {
  const column = { type: 0, color: 1, name: 2 }[ruleKey];
  return items.filter((item) => item[column] === ruleValue).length;
}

module.exports = { countMatches };
