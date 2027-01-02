from itertools import accumulate

def max_profit(prices: list[int], strategy: list[int], k: int) -> int:
    value = [0, *accumulate(p * s for p, s in zip(prices, strategy))]
    price = [0, *accumulate(prices)]
    base = best = value[-1]
    for i in range(len(prices) - k + 1):
        best = max(best, base - (value[i + k] - value[i]) + price[i + k] - price[i + k // 2])
    return best
