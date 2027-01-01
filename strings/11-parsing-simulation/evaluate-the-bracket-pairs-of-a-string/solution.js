function evaluate(s, knowledge) {
  const values = new Map(knowledge);
  return s.replace(/\((\w+)\)/g, (_, key) => values.get(key) ?? '?');
}

module.exports = { evaluate };
