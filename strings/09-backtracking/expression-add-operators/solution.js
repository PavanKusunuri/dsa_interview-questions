function addOperators(num, target) {
  const result = [];
  const backtrack = (i, expression, value, last) => {
    if (i === num.length) {
      if (value === target) result.push(expression);
      return;
    }
    for (let j = i + 1; j <= num.length; j++) {
      const text = num.slice(i, j);
      if (text.length > 1 && text[0] === '0') break;
      const n = Number(text);
      if (i === 0) backtrack(j, text, n, n);
      else {
        backtrack(j, `${expression}+${text}`, value + n, n);
        backtrack(j, `${expression}-${text}`, value - n, -n);
        backtrack(j, `${expression}*${text}`, value - last + last * n, last * n);
      }
    }
  };
  backtrack(0, '', 0, 0);
  return result;
}

module.exports = { addOperators };
