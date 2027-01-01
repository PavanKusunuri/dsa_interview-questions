function largestWordCount(messages, senders) {
  const total = new Map();
  messages.forEach((m, i) => {
    total.set(senders[i], (total.get(senders[i]) ?? 0) + m.split(' ').length);
  });
  let best = '';
  let bestCount = 0;
  for (const [name, count] of total) {
    if (count > bestCount || (count === bestCount && name > best)) {
      best = name;
      bestCount = count;
    }
  }
  return best;
}

module.exports = { largestWordCount };
