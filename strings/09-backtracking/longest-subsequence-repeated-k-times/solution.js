function longestSubsequenceRepeatedK(s, k) {
  const letters = [...new Set(s)].filter((c) => s.split(c).length > k).sort();
  const repeats = (seq) => {
    const target = seq.repeat(k);
    let j = 0;
    for (let i = 0; i < s.length && j < target.length; i++) if (s[i] === target[j]) j++;
    return j === target.length;
  };
  const queue = [''];
  for (let head = 0; head < queue.length; head++) {
    for (const c of letters) if (repeats(queue[head] + c)) queue.push(queue[head] + c);
  }
  return queue[queue.length - 1];
}

module.exports = { longestSubsequenceRepeatedK };
