def max_output(n: int, edges: list[list[int]], price: list[int]) -> int:
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    parent, order = [-1] * n, [0]
    for node in order:
        for other in graph[node]:
            if other != parent[node]:
                parent[other] = node
                order.append(other)
    full, cut = price[:], [0] * n  # best downward sum with and without the end node
    best = 0
    for child in reversed(order[1:]):
        node = parent[child]
        best = max(best, full[node] + cut[child], cut[node] + full[child])
        full[node] = max(full[node], full[child] + price[node])
        cut[node] = max(cut[node], cut[child] + price[node])
    return best
