function minMutation(startGene, endGene, bank) {
  const unused = new Set(bank);
  let level = [startGene];
  for (let steps = 0; level.length; steps++) {
    const following = [];
    for (const gene of level) {
      if (gene === endGene) return steps;
      for (let i = 0; i < gene.length; i++) {
        for (const c of 'ACGT') {
          const candidate = gene.slice(0, i) + c + gene.slice(i + 1);
          if (unused.delete(candidate)) following.push(candidate);
        }
      }
    }
    level = following;
  }
  return -1;
}

module.exports = { minMutation };
