from functools import cache
from math import inf

def remove_ones(grid):
    m, n = len(grid), len(grid[0])
    start = sum(1 << (r * n + c) for r in range(m) for c in range(n) if grid[r][c])

    @cache
    def solve(mask):
        if not mask:
            return 0
        best = inf
        for bit in range(m * n):
            if mask >> bit & 1:
                r, c = divmod(bit, n)
                cleared = mask & ~(((1 << n) - 1) << (r * n))
                for i in range(m):
                    cleared &= ~(1 << (i * n + c))
                best = min(best, 1 + solve(cleared))
        return best

    return solve(start)
