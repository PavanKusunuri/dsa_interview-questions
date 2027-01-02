from collections import defaultdict

def difference_of_distinct_values(grid: list[list[int]]) -> list[list[int]]:
    m, n = len(grid), len(grid[0])
    result = [[0] * n for _ in range(m)]
    diagonals = defaultdict(list)
    for r in range(m):
        for c in range(n):
            diagonals[r - c].append((r, c))
    for cells in diagonals.values():
        seen = set()
        for r, c in cells:
            result[r][c] = len(seen)
            seen.add(grid[r][c])
        seen = set()
        for r, c in reversed(cells):
            result[r][c] = abs(result[r][c] - len(seen))
            seen.add(grid[r][c])
    return result
