function maxValueInsert(n, x) {
  const negative = n[0] === '-';
  for (let i = negative ? 1 : 0; i < n.length; i++) {
    const d = Number(n[i]);
    if (negative ? d > x : d < x) return n.slice(0, i) + x + n.slice(i);
  }
  return n + x;
}

module.exports = { maxValueInsert };
