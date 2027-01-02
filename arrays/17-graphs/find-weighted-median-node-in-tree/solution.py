def find_median(n: int, edges: list[list[int]], queries: list[list[int]]) -> list[int]:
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

    def ancestor(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        gap, level = depth[a] - depth[b], 0
        while gap:
            if gap & 1:
                a = up[level][a]
            gap >>= 1
            level += 1
        if a != b:
            for table in reversed(up):
                if table[a] != table[b]:
                    a, b = table[a], table[b]
            a = parent[a]
        return a

    result = []
    for u, v in queries:
        top = ancestor(u, v)
        total = reach[u] + reach[v] - 2 * reach[top]
        if 2 * (reach[u] - reach[top]) >= total:
            x = u
            for table in reversed(up):
                if 2 * (reach[u] - reach[table[x]]) < total:
                    x = table[x]
            if 2 * (reach[u] - reach[x]) < total:
                x = parent[x]
        else:
            x = v
            for table in reversed(up):
                if 2 * (reach[u] - 2 * reach[top] + reach[table[x]]) >= total:
                    x = table[x]
        result.append(x)
    return result
