def count_unguarded(m: int, n: int, guards: list[list[int]], walls: list[list[int]]) -> int:
    grid = [[0] * n for _ in range(m)]
    for r, c in guards + walls:
        grid[r][c] = 2
    for r, c in guards:
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            i, j = r + dr, c + dc
            while 0 <= i < m and 0 <= j < n and grid[i][j] != 2:
                grid[i][j] = 1
                i, j = i + dr, j + dc
    return sum(row.count(0) for row in grid)
