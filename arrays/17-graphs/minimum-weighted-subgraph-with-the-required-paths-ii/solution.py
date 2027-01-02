def minimum_weight(edges: list[list[int]], queries: list[list[int]]) -> list[int]:
    n = len(edges) + 1
    adjacent = [[] for _ in range(n)]
    for u, v, w in edges:
        adjacent[u].append((v, w))
        adjacent[v].append((u, w))
    parent, depth, reach = [0] * n, [0] * n, [0] * n
    order = [0]
    for node in order:
        for child, w in adjacent[node]:
            if child != parent[node]:
                parent[child] = node
                depth[child] = depth[node] + 1
                reach[child] = reach[node] + w
                order.append(child)
    up = [parent]
    for _ in range(n.bit_length() - 1):
        last = up[-1]
        up.append([last[p] for p in last])

    def distance(a, b):
        x, y = (a, b) if depth[a] >= depth[b] else (b, a)
        gap = depth[x] - depth[y]
        level = 0
        while gap:
            if gap & 1:
                x = up[level][x]
            gap >>= 1
            level += 1
        if x != y:
            for table in reversed(up):
                if table[x] != table[y]:
                    x, y = table[x], table[y]
            x = parent[x]
        return reach[a] + reach[b] - 2 * reach[x]

    return [(distance(a, b) + distance(b, c) + distance(a, c)) // 2 for a, b, c in queries]
