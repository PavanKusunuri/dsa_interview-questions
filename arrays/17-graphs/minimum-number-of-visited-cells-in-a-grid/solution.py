def minimum_visited_cells(grid: list[list[int]]) -> int:
    m, n = len(grid), len(grid[0])
    seen = [0] * (m * n)
    seen[0] = 1
    rows = [list(range(n + 1)) for _ in range(m)]
    cols = [list(range(m + 1)) for _ in range(n)]

    def find(following, x):
        while following[x] != x:
            following[x] = following[following[x]]
            x = following[x]
        return x

    queue = [(0, 0)]
    for r, c in queue:
        step, here = grid[r][c], seen[r * n + c]
        x = find(rows[r], c + 1)
        while x < n and x <= c + step:
            if not seen[r * n + x]:
                seen[r * n + x] = here + 1
                queue.append((r, x))
            rows[r][x] = x + 1
            x = find(rows[r], x + 1)
        y = find(cols[c], r + 1) if r + 1 < m else m
        while y < m and y <= r + step:
            if not seen[y * n + c]:
                seen[y * n + c] = here + 1
                queue.append((y, c))
            cols[c][y] = y + 1
            y = find(cols[c], y + 1)
    return seen[-1] or -1
