function clearStars(s) {
  const stacks = Array.from({ length: 26 }, () => []);
  const keep = new Array(s.length).fill(true);
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '*') {
      keep[i] = false;
      keep[stacks.find((stack) => stack.length).pop()] = false;
    } else stacks[s.charCodeAt(i) - 97].push(i);
  }
  return [...s].filter((_, i) => keep[i]).join('');
}

module.exports = { clearStars };
