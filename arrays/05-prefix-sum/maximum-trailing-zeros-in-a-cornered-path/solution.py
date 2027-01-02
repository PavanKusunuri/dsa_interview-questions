def max_trailing_zeros(grid: list[list[int]]) -> int:
    def factors(x, p):
        count = 0
        while x % p == 0:
            x //= p
            count += 1
        return count

    def running(line):
        result = [(0, 0)]
        for two, five in line:
            result.append((result[-1][0] + two, result[-1][1] + five))
        return result

    def minus(a, b):
        return (a[0] - b[0], a[1] - b[1])

    cells = [[(factors(x, 2), factors(x, 5)) for x in row] for row in grid]
    across = [running(row) for row in cells]
    down = [running(column) for column in zip(*cells)]
    best = 0
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            sideways = (across[r][c + 1], minus(across[r][-1], across[r][c]))
            vertical = (down[c][r], minus(down[c][-1], down[c][r + 1]))  # corner excluded
            for h in sideways:
                for v in vertical:
                    best = max(best, min(h[0] + v[0], h[1] + v[1]))
    return best
