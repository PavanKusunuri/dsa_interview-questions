function smallestFromLeaf(values) {
  const letter = (v) => String.fromCharCode(97 + v);
  const queue = [letter(values[0])];
  let best = null;
  for (let head = 0, i = 1; head < queue.length; head++) {
    let leaf = true;
    for (let side = 0; side < 2; side++, i++) {
      if (i < values.length && values[i] !== null) {
        queue.push(letter(values[i]) + queue[head]);
        leaf = false;
      }
    }
    if (leaf && (best === null || queue[head] < best)) best = queue[head];
  }
  return best;
}

module.exports = { smallestFromLeaf };
