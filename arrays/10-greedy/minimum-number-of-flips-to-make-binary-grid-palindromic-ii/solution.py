def min_flips(grid: list[list[int]]) -> int:
    m, n = len(grid), len(grid[0])
    total = 0
    for r in range(m // 2):
        for c in range(n // 2):
            ones = grid[r][c] + grid[r][n - 1 - c] + grid[m - 1 - r][c] + grid[m - 1 - r][n - 1 - c]
            total += min(ones, 4 - ones)
    pairs = []
    if m % 2:
        pairs += [(grid[m // 2][c], grid[m // 2][n - 1 - c]) for c in range(n // 2)]
    if n % 2:
        pairs += [(grid[r][n // 2], grid[m - 1 - r][n // 2]) for r in range(m // 2)]
    different = sum(a != b for a, b in pairs)
    doubles = sum(a and b for a, b in pairs)
    total += different
    if doubles % 2 and not different:
        total += 2
    if m % 2 and n % 2:
        total += grid[m // 2][n // 2]
    return total
