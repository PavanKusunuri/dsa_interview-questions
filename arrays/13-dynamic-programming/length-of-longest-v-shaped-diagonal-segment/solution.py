from functools import cache

def len_of_v_diagonal(grid: list[list[int]]) -> int:
    n, m = len(grid), len(grid[0])
    steps = ((1, 1), (1, -1), (-1, -1), (-1, 1))

    @cache
    def walk(r, c, d, turned, expect):
        best = 0
        for nd in (d,) if turned else (d, (d + 1) % 4):
            x, y = r + steps[nd][0], c + steps[nd][1]
            if 0 <= x < n and 0 <= y < m and grid[x][y] == expect:
                best = max(best, 1 + walk(x, y, nd, turned or nd != d, 2 - expect))
        return best

    best = 0
    for r in range(n):
        for c in range(m):
            if grid[r][c] != 1:
                continue
            best = max(best, 1)
            for d, (dr, dc) in enumerate(steps):
                x, y = r + dr, c + dc
                if 0 <= x < n and 0 <= y < m and grid[x][y] == 2:
                    best = max(best, 2 + walk(x, y, d, False, 0))
    return best
