def get_descent_periods(prices: list[int]) -> int:
    total = run = 0
    for i, p in enumerate(prices):
        run = run + 1 if i and prices[i - 1] - p == 1 else 1
        total += run
    return total
