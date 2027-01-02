def number_of_good_paths(vals: list[int], edges: list[list[int]]) -> int:
    n = len(vals)
    parent, count = list(range(n)), [1] * n
    top = vals[:]

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = n
    for a, b in sorted(edges, key=lambda e: max(vals[e[0]], vals[e[1]])):
        x, y = find(a), find(b)
        if top[x] < top[y]:
            x, y = y, x
        if top[x] == top[y]:
            total += count[x] * count[y]
            count[x] += count[y]
        parent[y] = x
    return total
