def find_ball(grid: list[list[int]]) -> list[int]:
    n = len(grid[0])

    def drop(c):
        for row in grid:
            d = row[c]
            if not (0 <= c + d < n and row[c + d] == d):
                return -1
            c += d
        return c

    return [drop(c) for c in range(n)]
