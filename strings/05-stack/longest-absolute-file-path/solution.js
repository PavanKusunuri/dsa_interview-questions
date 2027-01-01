function lengthLongestPath(text) {
  const lengths = [0];
  let best = 0;
  for (const line of text.split('\n')) {
    const name = line.replace(/^\t+/, '');
    const depth = line.length - name.length;
    if (name.includes('.')) best = Math.max(best, lengths[depth] + name.length);
    else lengths[depth + 1] = lengths[depth] + name.length + 1;
  }
  return best;
}

module.exports = { lengthLongestPath };
