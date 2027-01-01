function findRestaurant(list1, list2) {
  const index = new Map(list1.map((name, i) => [name, i]));
  let best = Infinity;
  let result = [];
  list2.forEach((name, j) => {
    if (!index.has(name)) return;
    const total = index.get(name) + j;
    if (total < best) {
      best = total;
      result = [name];
    } else if (total === best) result.push(name);
  });
  return result;
}

module.exports = { findRestaurant };
