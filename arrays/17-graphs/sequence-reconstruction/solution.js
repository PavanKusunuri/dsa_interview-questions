function sequenceReconstruction(nums, sequences) {
  const position = new Map(nums.map((x, i) => [x, i]));
  const linked = new Set();
  const present = new Set();
  for (const sequence of sequences) {
    for (let i = 0; i < sequence.length; i++) {
      const at = position.get(sequence[i]);
      if (at === undefined) return false;
      present.add(sequence[i]);
      if (!i) continue;
      const before = position.get(sequence[i - 1]);
      if (before >= at) return false;
      if (before + 1 === at) linked.add(before);
    }
  }
  return present.size === nums.length && linked.size === nums.length - 1;
}

module.exports = { sequenceReconstruction };
