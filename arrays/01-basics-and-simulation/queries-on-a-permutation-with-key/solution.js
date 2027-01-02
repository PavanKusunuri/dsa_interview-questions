function processQueries(queries, m) {
  const order = Array.from({ length: m }, (_, i) => i + 1);
  return queries.map((q) => {
    const i = order.indexOf(q);
    order.unshift(...order.splice(i, 1));
    return i;
  });
}

module.exports = { processQueries };
