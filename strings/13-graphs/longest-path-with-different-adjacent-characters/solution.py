def longest_path(parent: list[int], s: str) -> int:
    n = len(parent)
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[parent[i]].append(i)
    order = [0]
    for node in order:
        order.extend(children[node])
    chain, best = [1] * n, 1
    for node in reversed(order[1:]):
        up = parent[node]
        if s[node] != s[up]:
            best = max(best, chain[up] + chain[node])
            chain[up] = max(chain[up], chain[node] + 1)
    return best
