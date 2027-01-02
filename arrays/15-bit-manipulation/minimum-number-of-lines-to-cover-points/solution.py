from functools import cache

def minimum_lines(points):
    n = len(points)

    def on_line(i, j):
        (ax, ay), (bx, by) = points[i], points[j]
        mask = 0
        for k, (x, y) in enumerate(points):
            if (bx - ax) * (y - ay) == (by - ay) * (x - ax):
                mask |= 1 << k
        return mask

    lines = [[on_line(i, j) for j in range(n)] for i in range(n)]

    @cache
    def solve(mask):
        if not mask:
            return 0
        i = (mask & -mask).bit_length() - 1
        rest = mask & (mask - 1)
        if not rest:
            return 1
        return 1 + min(solve(mask & ~lines[i][j]) for j in range(i + 1, n) if mask >> j & 1)

    return solve((1 << n) - 1)
