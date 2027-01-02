def minimum_cost(n: int, edges: list[list[int]], query: list[list[int]]) -> list[int]:
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v, _ in edges:
        parent[find(u)] = find(v)
    value = [-1] * n
    for u, _, w in edges:
        value[find(u)] &= w
    return [value[find(s)] if find(s) == find(t) else -1 for s, t in query]
