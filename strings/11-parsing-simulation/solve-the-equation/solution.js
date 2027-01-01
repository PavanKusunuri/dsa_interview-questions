function solveEquation(equation) {
  const parse = (side) => {
    let coefficient = 0;
    let constant = 0;
    for (const term of side.match(/[+-]?(\d*x|\d+)/g) ?? []) {
      if (term.endsWith('x')) {
        const head = term.slice(0, -1);
        coefficient += head === '' || head === '+' ? 1 : head === '-' ? -1 : Number(head);
      } else constant += Number(term);
    }
    return [coefficient, constant];
  };
  const [left, right] = equation.split('=');
  const [a, b] = parse(left);
  const [c, d] = parse(right);
  const coefficient = a - c;
  const constant = d - b;
  if (coefficient === 0) return constant === 0 ? 'Infinite solutions' : 'No solution';
  return `x=${Math.floor(constant / coefficient)}`;
}

module.exports = { solveEquation };
