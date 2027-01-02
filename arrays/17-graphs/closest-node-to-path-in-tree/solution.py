def closest_node(n, edges, query):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    depth, parent = [0] * n, [0] * n
    order = [0]
    for node in order:
        for child in graph[node]:
            if child != parent[node]:
                parent[child], depth[child] = node, depth[node] + 1
                order.append(child)
    up = [parent]
    for _ in range(n.bit_length()):
        up.append([up[-1][p] for p in up[-1]])

    def lca(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        for k, table in enumerate(up):
            if depth[a] - depth[b] >> k & 1:
                a = table[a]
        for table in reversed(up):
            if table[a] != table[b]:
                a, b = table[a], table[b]
        return a if a == b else parent[a]

    return [max((lca(s, e), lca(s, x), lca(e, x)), key=depth.__getitem__) for s, e, x in query]
