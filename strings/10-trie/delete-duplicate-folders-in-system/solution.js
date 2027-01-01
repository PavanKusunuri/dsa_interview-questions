function deleteDuplicateFolder(paths) {
  const root = new Map();
  for (const path of paths) {
    let node = root;
    for (const name of path) {
      if (!node.has(name)) node.set(name, new Map());
      node = node.get(name);
    }
  }
  const count = new Map();
  const signature = new Map();
  const serialise = (node) => {
    const text = [...node.keys()].sort().map((n) => `(${n}${serialise(node.get(n))})`).join('');
    signature.set(node, text);
    if (text) count.set(text, (count.get(text) ?? 0) + 1);
    return text;
  };
  serialise(root);
  const result = [];
  const collect = (node, path) => {
    for (const [name, child] of node) {
      if (signature.get(child) && count.get(signature.get(child)) > 1) continue;
      result.push([...path, name]);
      collect(child, [...path, name]);
    }
  };
  collect(root, []);
  return result;
}

module.exports = { deleteDuplicateFolder };
