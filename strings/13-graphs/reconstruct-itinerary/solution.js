function findItinerary(tickets) {
  const graph = new Map();
  const sorted = [...tickets].sort((a, b) => (a.join() < b.join() ? 1 : -1));
  for (const [from, to] of sorted) {
    if (!graph.has(from)) graph.set(from, []);
    graph.get(from).push(to);
  }
  const stack = ['JFK'];
  const route = [];
  while (stack.length) {
    while (graph.get(stack[stack.length - 1])?.length) {
      stack.push(graph.get(stack[stack.length - 1]).pop());
    }
    route.push(stack.pop());
  }
  return route.reverse();
}

module.exports = { findItinerary };
