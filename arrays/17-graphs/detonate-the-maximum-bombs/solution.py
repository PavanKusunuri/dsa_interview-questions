def maximum_detonation(bombs: list[list[int]]) -> int:
    graph = [[j for j, (x2, y2, _) in enumerate(bombs) if (x - x2) ** 2 + (y - y2) ** 2 <= r * r]
             for x, y, r in bombs]
    best = 0
    for start in range(len(bombs)):
        seen, stack = {start}, [start]
        while stack:
            for j in graph[stack.pop()]:
                if j not in seen:
                    seen.add(j)
                    stack.append(j)
        best = max(best, len(seen))
    return best
