def max_killed_enemies(grid):
    m, n = len(grid), len(grid[0])
    hits = [[0] * n for _ in range(m)]
    lines = [[(r, c) for c in range(n)] for r in range(m)] + [[(r, c) for r in range(m)] for c in range(n)]
    for line in lines:
        segment, enemies = [], 0
        for cell in line + [None]:
            value = grid[cell[0]][cell[1]] if cell else "W"
            if value == "W":
                for r, c in segment:
                    hits[r][c] += enemies
                segment, enemies = [], 0
            elif value == "E":
                enemies += 1
            else:
                segment.append(cell)
    return max(max(row) for row in hits)
