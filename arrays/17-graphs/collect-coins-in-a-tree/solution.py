def collect_the_coins(coins: list[int], edges: list[list[int]]) -> int:
    n = len(coins)
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    degree = [len(g) for g in graph]
    removed = [False] * n

    def remove(u):
        removed[u] = True
        for v in graph[u]:
            degree[v] -= 1

    stack = [u for u in range(n) if degree[u] == 1 and not coins[u]]
    while stack:
        u = stack.pop()
        remove(u)
        stack += [v for v in graph[u] if not removed[v] and degree[v] == 1 and not coins[v]]
    for _ in range(2):
        for u in [u for u in range(n) if not removed[u] and degree[u] <= 1]:
            remove(u)
    return 2 * sum(not removed[a] and not removed[b] for a, b in edges)
