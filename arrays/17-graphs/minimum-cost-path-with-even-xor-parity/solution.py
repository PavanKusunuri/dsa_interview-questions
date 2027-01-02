from math import inf

def min_activation_cost(edges: list[list[int]], values: list[int]) -> int:
    n = len(values)
    odd = [bin(v).count("1") % 2 for v in values]
    graph = [[] for _ in range(n)]
    best = inf
    for u, v, cost in edges:
        graph[u].append((v, cost))
        graph[v].append((u, cost))
        if not odd[u] and not odd[v]:
            best = min(best, cost)
    parent, above = [-1] * n, [0] * n
    order = [0]
    for node in order:
        for child, cost in graph[node]:
            if child != parent[node]:
                parent[child], above[child] = node, cost
                order.append(child)
    nearest = [0 if flag else inf for flag in odd]
    for node in reversed(order[1:]):
        up = parent[node]
        through = nearest[node] + above[node]
        best = min(best, nearest[up] + through)
        nearest[up] = min(nearest[up], through)
    return best if best < inf else -1
