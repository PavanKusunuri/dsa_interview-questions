def shortest_distance(grid):
    m, n = len(grid), len(grid[0])
    total = [[0] * n for _ in range(m)]
    reached = [[0] * n for _ in range(m)]
    buildings = [(r, c) for r in range(m) for c in range(n) if grid[r][c] == 1]
    for start in buildings:
        seen = {start}
        layer = [start]
        distance = 0
        while layer:
            distance += 1
            grown = []
            for r, c in layer:
                for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= a < m and 0 <= b < n and grid[a][b] == 0 and (a, b) not in seen:
                        seen.add((a, b))
                        total[a][b] += distance
                        reached[a][b] += 1
                        grown.append((a, b))
            layer = grown
    options = [total[r][c] for r in range(m) for c in range(n)
               if grid[r][c] == 0 and reached[r][c] == len(buildings)]
    return min(options, default=-1)
