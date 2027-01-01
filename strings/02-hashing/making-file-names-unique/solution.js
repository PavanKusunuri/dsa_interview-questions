function getFolderNames(names) {
  const nextSuffix = new Map();
  return names.map((name) => {
    let candidate = name;
    let k = nextSuffix.get(name) ?? 1;
    while (nextSuffix.has(candidate)) candidate = `${name}(${k++})`;
    nextSuffix.set(name, k);
    if (!nextSuffix.has(candidate)) nextSuffix.set(candidate, 1);
    return candidate;
  });
}

module.exports = { getFolderNames };
