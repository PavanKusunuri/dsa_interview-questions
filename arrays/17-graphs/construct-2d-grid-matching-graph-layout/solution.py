def construct_grid_layout(n: int, edges: list[list[int]]) -> list[list[int]]:
    adjacent = [[] for _ in range(n)]
    for u, v in edges:
        adjacent[u].append(v)
        adjacent[v].append(u)
    degree = [len(a) for a in adjacent]
    corner = degree.index(min(degree))
    row = [corner]
    used = {corner}
    if degree[corner] > 1:
        row.append(min(adjacent[corner], key=lambda v: degree[v]))
        used.add(row[-1])
    while degree[corner] == 1 or degree[row[-1]] > degree[corner]:
        choices = [v for v in adjacent[row[-1]] if v not in used and (degree[corner] == 1 or degree[v] < 4)]
        if not choices:
            break
        row.append(min(choices, key=lambda v: degree[v]))
        used.add(row[-1])
    grid = [row]
    for _ in range(n // len(row) - 1):
        below = []
        for x in grid[-1]:
            y = next(v for v in adjacent[x] if v not in used)
            used.add(y)
            below.append(y)
        grid.append(below)
    return grid
