def min_increase(n: int, edges: list[list[int]], cost: list[int]) -> int:
    adjacent = [[] for _ in range(n)]
    for u, v in edges:
        adjacent[u].append(v)
        adjacent[v].append(u)
    parent = [-1] * n
    order = [0]
    for node in order:
        for child in adjacent[node]:
            if child != parent[node]:
                parent[child] = node
                order.append(child)
    below = [[] for _ in range(n)]
    changed = 0
    for node in reversed(order):
        best = max(below[node], default=0)
        changed += sum(v < best for v in below[node])
        if node:
            below[parent[node]].append(best + cost[node])
    return changed
