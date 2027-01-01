function numberToWords(num) {
  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven',
    'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen',
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const words = (n) => {
    if (n >= 100) return [ones[Math.floor(n / 100)], 'Hundred', ...words(n % 100)];
    if (n >= 20) return [tens[Math.floor(n / 10)], ...words(n % 10)];
    return n ? [ones[n]] : [];
  };
  const result = [];
  for (const [value, name] of [[1e9, 'Billion'], [1e6, 'Million'], [1e3, 'Thousand'], [1, '']]) {
    const group = Math.floor(num / value);
    num %= value;
    if (group) result.push(...words(group), ...(name ? [name] : []));
  }
  return result.join(' ') || 'Zero';
}

module.exports = { numberToWords };
