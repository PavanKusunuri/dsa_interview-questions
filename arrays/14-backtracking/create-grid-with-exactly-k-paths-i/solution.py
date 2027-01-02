def create_grid(m: int, n: int, k: int) -> list[str]:
    blocks = {
        1: [["."]],
        2: [["..", ".."]],
        3: [["...", "..."], ["..", "..", ".."]],
        4: [["....", "...."], ["..", "..", "..", ".."], ["..#", "...", "#.."]],
    }
    for block in blocks[k]:
        rows, cols = len(block), len(block[0])
        if rows <= m and cols <= n:
            grid = [["#"] * n for _ in range(m)]
            for i, line in enumerate(block):
                grid[i][:cols] = line
            for i in range(rows, m):
                grid[i][cols - 1] = "."
            for j in range(cols, n):
                grid[m - 1][j] = "."
            return ["".join(row) for row in grid]
    return []
