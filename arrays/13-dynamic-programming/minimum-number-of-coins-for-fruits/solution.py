def minimum_coins(prices: list[int]) -> int:
    n = len(prices)
    best = [0] * (n + 2)
    for i in range(n, 0, -1):
        best[i] = prices[i - 1] + (0 if 2 * i >= n else min(best[i + 1:2 * i + 2]))
    return best[1]
