def maximal_path_quality(values: list[int], edges: list[list[int]], max_time: int) -> int:
    graph = [[] for _ in values]
    for a, b, t in edges:
        graph[a].append((b, t))
        graph[b].append((a, t))
    visits = [0] * len(values)
    visits[0] = 1
    best = 0

    def walk(node, time, quality):
        nonlocal best
        if node == 0:
            best = max(best, quality)
        for other, t in graph[node]:
            if time + t <= max_time:
                gain = 0 if visits[other] else values[other]
                visits[other] += 1
                walk(other, time + t, quality + gain)
                visits[other] -= 1

    walk(0, 0, values[0])
    return best
