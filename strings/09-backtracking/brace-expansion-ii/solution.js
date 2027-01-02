function braceExpansionII(expression) {
  let pos = 0;
  const peek = () => expression[pos] ?? '}';
  const expr = () => {
    const result = term();
    while (peek() === ',') {
      pos++;
      for (const word of term()) result.add(word);
    }
    return result;
  };
  const term = () => {
    let result = [''];
    while (peek() !== ',' && peek() !== '}') {
      let factor;
      if (peek() === '{') {
        pos++;
        factor = [...expr()];
      } else factor = [peek()];
      pos++;
      result = result.flatMap((a) => factor.map((b) => a + b));
    }
    return new Set(result);
  };
  return [...expr()].sort();
}

module.exports = { braceExpansionII };
