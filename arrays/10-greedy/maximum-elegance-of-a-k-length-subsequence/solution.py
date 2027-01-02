def find_maximum_elegance(items: list[list[int]], k: int) -> int:
    ranked = sorted(items, reverse=True)
    seen, spare, total = set(), [], 0
    for profit, category in ranked[:k]:
        total += profit
        if category in seen:
            spare.append(profit)
        seen.add(category)
    best = total + len(seen) ** 2
    for profit, category in ranked[k:]:
        if category not in seen and spare:
            total += profit - spare.pop()
            seen.add(category)
            best = max(best, total + len(seen) ** 2)
    return best
