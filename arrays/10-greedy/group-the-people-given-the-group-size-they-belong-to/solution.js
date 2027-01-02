function groupThePeople(groupSizes) {
  const waiting = new Map();
  const result = [];
  groupSizes.forEach((size, i) => {
    if (!waiting.has(size)) waiting.set(size, []);
    waiting.get(size).push(i);
    if (waiting.get(size).length === size) {
      result.push(waiting.get(size));
      waiting.delete(size);
    }
  });
  return result;
}

module.exports = { groupThePeople };
