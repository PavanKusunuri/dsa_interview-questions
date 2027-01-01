function validateCoupons(code, businessLine, isActive) {
  const rank = new Map(['electronics', 'grocery', 'pharmacy', 'restaurant'].map((x, i) => [x, i]));
  return code
    .map((c, i) => [rank.get(businessLine[i]), c, isActive[i]])
    .filter(([r, c, active]) => active && r !== undefined && /^\w+$/.test(c))
    .sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0))
    .map(([, c]) => c);
}

module.exports = { validateCoupons };
