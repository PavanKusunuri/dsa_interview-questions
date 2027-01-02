function applySubstitutions(replacements, text) {
  const values = new Map(replacements);
  const memo = new Map();
  const expand = (template) => template.replace(/%(\w+)%/g, (_, key) => value(key));
  const value = (key) => {
    if (!memo.has(key)) memo.set(key, expand(values.get(key)));
    return memo.get(key);
  };
  return expand(text);
}

module.exports = { applySubstitutions };
