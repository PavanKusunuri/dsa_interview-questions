function firstNonRepeating(stream) {
  const count = {};
  const queue = [];
  let head = 0;
  let result = '';
  for (const c of stream) {
    count[c] = (count[c] ?? 0) + 1;
    queue.push(c);
    while (head < queue.length && count[queue[head]] > 1) head++;
    result += head < queue.length ? queue[head] : '#';
  }
  return result;
}

module.exports = { firstNonRepeating };
