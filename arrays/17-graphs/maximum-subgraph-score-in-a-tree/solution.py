def max_subgraph_score(n: int, edges: list[list[int]], good: list[int]) -> list[int]:
    adjacent = [[] for _ in range(n)]
    for a, b in edges:
        adjacent[a].append(b)
        adjacent[b].append(a)
    parent = [-1] * n
    order = [0]
    for node in order:
        for child in adjacent[node]:
            if child != parent[node]:
                parent[child] = node
                order.append(child)
    down = [1 if g else -1 for g in good]
    for node in reversed(order[1:]):
        down[parent[node]] += max(0, down[node])
    result = down[:]
    for node in order[1:]:
        result[node] = down[node] + max(0, result[parent[node]] - max(0, down[node]))
    return result
