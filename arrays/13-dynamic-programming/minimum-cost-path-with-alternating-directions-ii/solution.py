from math import inf

def min_cost(m: int, n: int, waitCost: list[list[int]]) -> int:
    row = [inf] * n
    for i in range(m):
        for j in range(n):
            enter = (i + 1) * (j + 1)
            if i == 0 and j == 0:
                row[j] = enter
                continue
            before = min(row[j], row[j - 1] if j else inf)
            row[j] = before + enter + waitCost[i][j]
    return row[-1] - (waitCost[-1][-1] if m * n > 1 else 0)
