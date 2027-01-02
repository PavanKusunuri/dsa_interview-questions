from collections import Counter

def maximum_sale_items(items: list[list[int]], budget: int) -> int:
    count = Counter(f for f, _ in items)
    top = max(count)
    best = [0] * (budget + 1)
    for factor, price in items:
        gain = sum(count.get(m, 0) for m in range(factor, top + 1, factor))
        for w in range(budget, price - 1, -1):
            if best[w - price] + gain > best[w]:
                best[w] = best[w - price] + gain
    cheapest = min(p for _, p in items)
    return max(value + (budget - w) // cheapest for w, value in enumerate(best))
