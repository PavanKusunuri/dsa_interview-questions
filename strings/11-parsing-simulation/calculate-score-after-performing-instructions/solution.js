function calculateInstructionScore(instructions, values) {
  const seen = new Set();
  let i = 0;
  let score = 0;
  while (i >= 0 && i < instructions.length && !seen.has(i)) {
    seen.add(i);
    if (instructions[i] === 'add') score += values[i++];
    else i += values[i];
  }
  return score;
}

module.exports = { calculateInstructionScore };
