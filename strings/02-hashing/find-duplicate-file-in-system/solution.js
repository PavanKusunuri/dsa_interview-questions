function findDuplicate(paths) {
  const byContent = new Map();
  for (const entry of paths) {
    const [directory, ...files] = entry.split(' ');
    for (const item of files) {
      const open = item.indexOf('(');
      const content = item.slice(open + 1, -1);
      if (!byContent.has(content)) byContent.set(content, []);
      byContent.get(content).push(`${directory}/${item.slice(0, open)}`);
    }
  }
  return [...byContent.values()].filter((group) => group.length > 1);
}

module.exports = { findDuplicate };
