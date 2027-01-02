def minimum_total_price(n: int, edges: list[list[int]], price: list[int], trips: list[list[int]]) -> int:
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    used = [0] * n

    def walk(node, parent, target):
        if node == target or any(v != parent and walk(v, node, target) for v in graph[node]):
            used[node] += 1
            return True
        return False

    for start, end in trips:
        walk(start, -1, end)

    def best(node, parent):
        full = used[node] * price[node]
        half = full // 2
        for v in graph[node]:
            if v != parent:
                keep, cut = best(v, node)
                full += min(keep, cut)
                half += keep
        return full, half

    return min(best(0, -1))
