from math import inf

def most_profitable_path(edges: list[list[int]], bob: int, amount: list[int]) -> int:
    n = len(amount)
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    parent, depth, order = [-1] * n, [0] * n, [0]
    for node in order:
        for other in graph[node]:
            if other != parent[node]:
                parent[other], depth[other] = node, depth[node] + 1
                order.append(other)
    bob_time = [inf] * n
    node, t = bob, 0
    while node != -1:
        bob_time[node] = t
        node, t = parent[node], t + 1
    income, best = [0] * n, -inf
    for node in order:
        gain = 0
        if depth[node] < bob_time[node]:
            gain = amount[node]
        elif depth[node] == bob_time[node]:
            gain = amount[node] // 2
        income[node] = (income[parent[node]] if node else 0) + gain
        if node and len(graph[node]) == 1:
            best = max(best, income[node])
    return best
