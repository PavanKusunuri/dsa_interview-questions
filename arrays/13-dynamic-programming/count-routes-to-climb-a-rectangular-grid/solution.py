from itertools import accumulate
from math import isqrt

def number_of_routes(grid: list[str], d: int) -> int:
    MOD = 10**9 + 7
    m = len(grid[0])
    reach = isqrt(d * d - 1)

    def window(values, width, row):
        prefix = [0, *accumulate(values)]
        return [(prefix[min(m, c + width + 1)] - prefix[max(0, c - width)]) % MOD if row[c] == "." else 0
                for c in range(m)]

    arrived = [int(cell == ".") for cell in grid[-1]]
    for i in range(len(grid) - 1, -1, -1):
        if i < len(grid) - 1:
            arrived = window(total, reach, grid[i])
        total = window(arrived, d, grid[i])
    return sum(total) % MOD
