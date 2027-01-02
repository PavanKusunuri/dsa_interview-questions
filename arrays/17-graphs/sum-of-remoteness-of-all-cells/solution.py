def sum_remoteness(grid):
    m, n = len(grid), len(grid[0])
    seen = set()
    parts = []
    for r in range(m):
        for c in range(n):
            if grid[r][c] == -1 or (r, c) in seen:
                continue
            seen.add((r, c))
            cells = [(r, c)]
            for x, y in cells:
                for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= a < m and 0 <= b < n and grid[a][b] != -1 and (a, b) not in seen:
                        seen.add((a, b))
                        cells.append((a, b))
            parts.append((len(cells), sum(grid[x][y] for x, y in cells)))
    total = sum(s for _, s in parts)
    return sum(size * (total - s) for size, s in parts)
