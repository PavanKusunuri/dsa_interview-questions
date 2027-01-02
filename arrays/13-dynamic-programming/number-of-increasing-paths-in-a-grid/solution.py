def count_paths(grid: list[list[int]]) -> int:
    MOD = 10**9 + 7
    rows, cols = len(grid), len(grid[0])
    ways = [[1] * cols for _ in range(rows)]
    for value, r, c in sorted((grid[r][c], r, c) for r in range(rows) for c in range(cols)):
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and grid[i][j] < value:
                ways[r][c] = (ways[r][c] + ways[i][j]) % MOD
    return sum(map(sum, ways)) % MOD
