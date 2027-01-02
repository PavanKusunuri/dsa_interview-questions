def minimum_cost(cost: list[int]) -> int:
    return sum(c for i, c in enumerate(sorted(cost, reverse=True)) if i % 3 != 2)
