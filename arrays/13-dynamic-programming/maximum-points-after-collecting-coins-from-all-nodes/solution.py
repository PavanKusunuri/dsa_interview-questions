def maximum_points(edges: list[list[int]], coins: list[int], k: int) -> int:
    n = len(coins)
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
    keep = [[0] * 15 for _ in range(n)]
    halve = [[0] * 15 for _ in range(n)]
    best = None
    for node in reversed(order):
        best = [
            max((coins[node] >> h) - k + keep[node][h], (coins[node] >> h + 1) + halve[node][h])
            for h in range(15)
        ]
        up = parent[node]
        if up >= 0:
            for h in range(15):
                keep[up][h] += best[h]
                halve[up][h] += best[min(h + 1, 14)]
    return best[0]
