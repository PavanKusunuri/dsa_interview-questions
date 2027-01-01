function reformatDate(date) {
  const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const [day, month, year] = date.split(' ');
  const pad = (n) => String(n).padStart(2, '0');
  return `${year}-${pad(months.indexOf(month) + 1)}-${pad(parseInt(day, 10))}`;
}

module.exports = { reformatDate };
