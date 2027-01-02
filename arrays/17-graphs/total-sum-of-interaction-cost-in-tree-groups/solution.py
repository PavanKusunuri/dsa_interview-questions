from collections import Counter

def interaction_costs(n: int, edges: list[list[int]], group: list[int]) -> int:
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
    up = [(node, parent[node]) for node in reversed(order[1:])]
    total = 0
    for label, members in Counter(group).items():
        size = [int(g == label) for g in group]
        for node, above in up:
            c = size[node]
            if c:
                size[above] += c
                total += c * (members - c)
    return total
