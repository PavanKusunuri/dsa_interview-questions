def maximum_subtree_size(edges, colors):
    n = len(colors)
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    parent = [-1] * n
    order = [0]
    for node in order:
        for child in graph[node]:
            if child != parent[node]:
                parent[child] = node
                order.append(child)
    size, uniform = [1] * n, [True] * n
    best = 1
    for node in reversed(order):
        if uniform[node]:
            best = max(best, size[node])
        up = parent[node]
        if up >= 0:
            size[up] += size[node]
            uniform[up] &= uniform[node] and colors[up] == colors[node]
    return best
