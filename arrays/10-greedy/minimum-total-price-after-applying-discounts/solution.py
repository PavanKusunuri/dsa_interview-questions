def min_price(prices: list[int], discounts: list[int]) -> float:
    cuts = sorted(discounts, reverse=True)
    items = sorted(prices, reverse=True)
    saved = sum(p * d for p, d in zip(items, cuts))
    return (100 * sum(items) - saved) / 100
