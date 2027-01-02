from math import inf

def min_cost(grid: list[list[int]], k: int) -> int:
    m, n = len(grid), len(grid[0])
    if m == n == 1:
        return grid[0][0]
    moves = ((0, 1), (1, 0), (0, -1), (-1, 0))
    previous = None
    for _ in range(k + 1):
        layer = []
        for d, (dr, dc) in enumerate(moves):
            cost = [row[:] for row in previous[d]] if previous else [[inf] * n for _ in range(m)]
            for r in range(m)[::-1 if dr < 0 else 1]:
                for c in range(n)[::-1 if dc < 0 else 1]:
                    a, b = r - dr, c - dc
                    if not (0 <= a < m and 0 <= b < n):
                        continue
                    best = cost[a][b]
                    if a == b == 0:
                        best = min(best, grid[0][0])
                    if previous:
                        best = min(best, min(previous[e][a][b] for e in range(4) if e != d))
                    cost[r][c] = min(cost[r][c], best + grid[r][c])
            layer.append(cost)
        previous = layer
    answer = min(cost[-1][-1] for cost in previous)
    return answer if answer < inf else -1
