def assign_edge_weights(edges: list[list[int]], queries: list[list[int]]) -> list[int]:
    n = len(edges) + 1
    adjacent = [[] for _ in range(n + 1)]
    for u, v in edges:
        adjacent[u].append(v)
        adjacent[v].append(u)
    parent, depth = [1] * (n + 1), [0] * (n + 1)
    order = [1]
    for node in order:
        for child in adjacent[node]:
            if child != parent[node]:
                parent[child] = node
                depth[child] = depth[node] + 1
                order.append(child)
    up = [parent]
    for _ in range(n.bit_length() - 1):
        last = up[-1]
        up.append([last[p] for p in last])
    result = []
    for a, b in queries:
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
        length = depth[a] + depth[b] - 2 * depth[x]
        result.append(pow(2, length - 1, 10**9 + 7) if length else 0)
    return result
