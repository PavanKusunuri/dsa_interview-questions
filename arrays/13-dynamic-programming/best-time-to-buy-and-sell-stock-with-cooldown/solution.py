from math import inf

def max_profit(prices: list[int]) -> int:
    hold, sold, free = -inf, 0, 0
    for p in prices:
        hold, sold, free = max(hold, free - p), hold + p, max(free, sold)
    return max(sold, free)
