def num_distinct_islands2(grid):
    m, n = len(grid), len(grid[0])
    seen = set()
    shapes = set()
    for r in range(m):
        for c in range(n):
            if not grid[r][c] or (r, c) in seen:
                continue
            seen.add((r, c))
            cells = [(r, c)]
            for x, y in cells:
                for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= a < m and 0 <= b < n and grid[a][b] and (a, b) not in seen:
                        seen.add((a, b))
                        cells.append((a, b))
            variants = []
            for swap in (False, True):
                for sx in (1, -1):
                    for sy in (1, -1):
                        shape = [((y, x) if swap else (x, y)) for x, y in cells]
                        shape = [(x * sx, y * sy) for x, y in shape]
                        low_x, low_y = min(shape)
                        variants.append(tuple(sorted((x - low_x, y - low_y) for x, y in shape)))
            shapes.add(min(variants))
    return len(shapes)
