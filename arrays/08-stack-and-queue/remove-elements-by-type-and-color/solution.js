function canRemoveAll(types, colors, groupSize) {
  const stack = [];
  types.forEach((type, i) => {
    const top = stack[stack.length - 1];
    if (top && top.type === type && top.color === colors[i]) top.size++;
    else stack.push({ type, color: colors[i], size: 1 });
    if (stack[stack.length - 1].size === groupSize[type]) stack.pop();
  });
  return stack.length === 0;
}

module.exports = { canRemoveAll };
