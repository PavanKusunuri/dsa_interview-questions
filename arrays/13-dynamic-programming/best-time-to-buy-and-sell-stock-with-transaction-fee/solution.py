from math import inf

def max_profit(prices: list[int], fee: int) -> int:
    hold, free = -inf, 0
    for p in prices:
        hold, free = max(hold, free - p), max(free, hold + p - fee)
    return free
