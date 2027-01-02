from math import inf

def maximum_profit(prices: list[int], k: int) -> int:
    free = [0] * (k + 1)
    long = [-inf] * (k + 1)
    short = [-inf] * (k + 1)
    for p in prices:
        for j in range(k, 0, -1):
            free[j] = max(free[j], long[j] + p, short[j] - p)
            long[j] = max(long[j], free[j - 1] - p)
            short[j] = max(short[j], free[j - 1] + p)
    return max(free)
