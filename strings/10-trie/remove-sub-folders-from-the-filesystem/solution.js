function removeSubfolders(folder) {
  const result = [];
  // sort by path segments so a parent is immediately followed by its children
  const key = (p) => p.split('/').join('\u0000');
  for (const path of [...folder].sort((a, b) => (key(a) < key(b) ? -1 : 1))) {
    if (!result.length || !path.startsWith(result[result.length - 1] + '/')) result.push(path);
  }
  return result;
}

module.exports = { removeSubfolders };
