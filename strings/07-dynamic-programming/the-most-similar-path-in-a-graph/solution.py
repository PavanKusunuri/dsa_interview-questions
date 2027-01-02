def most_similar(n: int, roads: list[list[int]], names: list[str], target_path: list[str]) -> list[int]:
    graph = [[] for _ in range(n)]
    for a, b in roads:
        graph[a].append(b)
        graph[b].append(a)
    cost = [int(names[u] != target_path[0]) for u in range(n)]
    back = []
    for name in target_path[1:]:
        prev = [min(graph[u], key=cost.__getitem__) for u in range(n)]
        back.append(prev)
        cost = [cost[prev[u]] + (names[u] != name) for u in range(n)]
    path = [min(range(n), key=cost.__getitem__)]
    for prev in reversed(back):
        path.append(prev[path[-1]])
    return path[::-1]
