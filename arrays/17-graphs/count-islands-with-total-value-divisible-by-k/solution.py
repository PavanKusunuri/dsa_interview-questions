def count_islands(grid: list[list[int]], k: int) -> int:
    m, n = len(grid), len(grid[0])
    seen = [[False] * n for _ in range(m)]
    count = 0
    for r in range(m):
        for c in range(n):
            if not grid[r][c] or seen[r][c]:
                continue
            seen[r][c] = True
            stack, total = [(r, c)], 0
            while stack:
                x, y = stack.pop()
                total += grid[x][y]
                for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= a < m and 0 <= b < n and grid[a][b] and not seen[a][b]:
                        seen[a][b] = True
                        stack.append((a, b))
            count += total % k == 0
    return count
