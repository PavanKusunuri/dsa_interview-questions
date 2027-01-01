function titleToNumber(columnTitle) {
  let number = 0;
  for (const c of columnTitle) number = number * 26 + c.charCodeAt(0) - 64;
  return number;
}

module.exports = { titleToNumber };
