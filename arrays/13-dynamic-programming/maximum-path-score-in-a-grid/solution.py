from math import inf

def max_path_score(grid: list[list[int]], k: int) -> int:
    m, n = len(grid), len(grid[0])
    width = min(k, m + n) + 1
    none = [-inf] * width
    row = [none] * n
    for i in range(m):
        left = none
        for j in range(n):
            v = grid[i][j]
            if i or j:
                best = list(map(max, row[j], left))
            else:
                best = [0] + [-inf] * (width - 1)
            if v:
                best = [-inf] + [s + v for s in best[:-1]]
            row[j] = left = best
    answer = max(row[-1])
    return answer if answer > -inf else -1
