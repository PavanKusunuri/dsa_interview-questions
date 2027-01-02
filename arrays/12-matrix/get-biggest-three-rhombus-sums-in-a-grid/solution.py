def get_biggest_three(grid: list[list[int]]) -> list[int]:
    rows, cols = len(grid), len(grid[0])
    sums = set()
    for r in range(rows):
        for c in range(cols):
            sums.add(grid[r][c])
            size = 1
            while r + 2 * size < rows and c - size >= 0 and c + size < cols:
                total = sum(grid[r + k][c + k] + grid[r + size + k][c + size - k]
                            + grid[r + 2 * size - k][c - k] + grid[r + size - k][c - size + k]
                            for k in range(size))
                sums.add(total)
                size += 1
    return sorted(sums, reverse=True)[:3]
