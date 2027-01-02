def min_operations_queries(n: int, edges: list[list[int]], queries: list[list[int]]) -> list[int]:
    graph = [[] for _ in range(n)]
    for u, v, w in edges:
        graph[u].append((v, w - 1))
        graph[v].append((u, w - 1))
    depth, parent, count = [0] * n, [0] * n, [[0] * 26 for _ in range(n)]
    order = [0]
    for node in order:
        for other, w in graph[node]:
            if node and other == parent[node]:
                continue
            parent[other] = node
            depth[other] = depth[node] + 1
            count[other] = count[node][:]
            count[other][w] += 1
            order.append(other)
    up = [parent]
    for _ in range(14):
        up.append([up[-1][x] for x in up[-1]])

    def ancestor(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        for bit in range(15):
            if (depth[a] - depth[b]) >> bit & 1:
                a = up[bit][a]
        if a == b:
            return a
        for level in reversed(up):
            if level[a] != level[b]:
                a, b = level[a], level[b]
        return parent[a]

    result = []
    for a, b in queries:
        c = ancestor(a, b)
        length = depth[a] + depth[b] - 2 * depth[c]
        result.append(length - max(x + y - 2 * z for x, y, z in zip(count[a], count[b], count[c])))
    return result
