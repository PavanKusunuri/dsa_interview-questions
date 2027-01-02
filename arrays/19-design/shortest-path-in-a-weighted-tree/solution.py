def tree_queries(n: int, edges: list[list[int]], queries: list[list[int]]) -> list[int]:
    adjacent = [[] for _ in range(n + 1)]
    for u, v, w in edges:
        adjacent[u].append((v, w))
        adjacent[v].append((u, w))
    parent = [0] * (n + 1)
    weight = [0] * (n + 1)
    enter, leave = [0] * (n + 1), [0] * (n + 1)
    stack = [(1, False)]
    clock = 0
    while stack:
        node, done = stack.pop()
        if done:
            leave[node] = clock
            continue
        clock += 1
        enter[node] = clock
        stack.append((node, True))
        for child, w in adjacent[node]:
            if child != parent[node]:
                parent[child] = node
                weight[child] = w
                stack.append((child, False))
    tree = [0] * (n + 2)

    def add(i, value):
        while i <= n:
            tree[i] += value
            i += i & -i

    def shift(node, value):
        add(enter[node], value)
        add(leave[node] + 1, -value)

    for node in range(2, n + 1):
        shift(node, weight[node])
    result = []
    for query in queries:
        if query[0] == 1:
            _, u, v, w = query
            child = v if parent[v] == u else u
            shift(child, w - weight[child])
            weight[child] = w
        else:
            i, total = enter[query[1]], 0
            while i:
                total += tree[i]
                i &= i - 1
            result.append(total)
    return result
