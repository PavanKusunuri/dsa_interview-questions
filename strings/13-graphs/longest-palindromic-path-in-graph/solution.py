def longest_palindromic_path(n: int, edges: list[list[int]], label: str) -> int:
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    level = {(i, i, 1 << i) for i in range(n)}
    level_even = {(min(a, b), max(a, b), 1 << a | 1 << b) for a, b in edges if label[a] == label[b]}
    best = 1
    for size, frontier in ((1, level), (2, level_even)):
        while frontier:
            best = max(best, size)
            new = set()
            for u, v, mask in frontier:
                for a in graph[u]:
                    if mask >> a & 1:
                        continue
                    for b in graph[v]:
                        if b != a and not mask >> b & 1 and label[a] == label[b]:
                            new.add((min(a, b), max(a, b), mask | 1 << a | 1 << b))
            frontier, size = new, size + 2
    return best
