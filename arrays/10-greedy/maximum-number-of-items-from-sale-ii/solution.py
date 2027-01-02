from collections import Counter

def maximum_sale_items(items: list[list[int]], budget: int) -> int:
    count = Counter(f for f, _ in items)
    top = max(count)
    partners = {f: sum(count.get(m, 0) for m in range(f, top + 1, f)) - 1 for f in count}
    cheapest = min(p for _, p in items)
    total = 0
    for factor, price in sorted(items, key=lambda item: item[1]):
        if price >= 2 * cheapest:
            break
        take = min(partners[factor], budget // price)
        total += 2 * take
        budget -= take * price
    return total + budget // cheapest
