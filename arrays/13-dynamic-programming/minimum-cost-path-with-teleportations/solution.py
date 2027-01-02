from math import inf

def min_cost(grid: list[list[int]], k: int) -> int:
    m, n = len(grid), len(grid[0])
    top = max(map(max, grid))
    jump = [inf] * (top + 2)
    for _ in range(k + 1):
        table = []
        row = [inf] * n
        for i in range(m):
            for j in range(n):
                v = grid[i][j]
                if i or j:
                    row[j] = min(jump[v], min(row[j], row[j - 1] if j else inf) + v)
                else:
                    row[j] = 0
            table.append(row[:])
        jump = [inf] * (top + 2)
        for i in range(m):
            for j in range(n):
                v = grid[i][j]
                jump[v] = min(jump[v], table[i][j])
        for v in range(top, -1, -1):
            jump[v] = min(jump[v], jump[v + 1])
    return table[-1][-1]
