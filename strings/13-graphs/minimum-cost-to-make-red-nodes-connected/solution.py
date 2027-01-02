def min_cost(n: int, colors: str, edges: list[list[int]]) -> int:
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    parent, order = [-1] * n, [0]
    for u in order:
        for v in graph[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    size, gain = [1] * n, [0] * n
    red = heaviest = 0
    for u in reversed(order):
        weight = size[u] if colors[u] == "R" else -size[u]
        red += max(weight, 0)
        gain[u] += weight
        heaviest = max(heaviest, gain[u])
        p = parent[u]
        if p >= 0:
            size[p] += size[u]
            gain[p] += max(0, gain[u])
    return red - heaviest
