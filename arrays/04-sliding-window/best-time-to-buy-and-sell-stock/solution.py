def max_profit(prices: list[int]) -> int:
    cheapest, best = prices[0], 0
    for price in prices:
        cheapest = min(cheapest, price)
        best = max(best, price - cheapest)
    return best
