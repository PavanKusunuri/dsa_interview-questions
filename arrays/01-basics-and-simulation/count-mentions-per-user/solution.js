function countMentions(numberOfUsers, events) {
  const back = new Array(numberOfUsers).fill(0);
  const mentions = new Array(numberOfUsers).fill(0);
  const ordered = [...events].sort((a, b) => Number(a[1]) - Number(b[1]) || (a[0] !== 'OFFLINE') - (b[0] !== 'OFFLINE'));
  for (const [kind, stamp, value] of ordered) {
    const time = Number(stamp);
    if (kind === 'OFFLINE') back[Number(value)] = time + 60;
    else if (value === 'ALL') mentions.forEach((_, i) => mentions[i]++);
    else if (value === 'HERE') mentions.forEach((_, i) => back[i] <= time && mentions[i]++);
    else for (const token of value.split(' ')) mentions[Number(token.slice(2))]++;
  }
  return mentions;
}

module.exports = { countMentions };
