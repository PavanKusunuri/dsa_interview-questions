def maximum_happiness_sum(happiness: list[int], k: int) -> int:
    return sum(max(0, h - i) for i, h in enumerate(sorted(happiness, reverse=True)[:k]))
