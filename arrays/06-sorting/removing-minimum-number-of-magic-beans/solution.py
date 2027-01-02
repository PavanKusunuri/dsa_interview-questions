def minimum_removal(beans: list[int]) -> int:
    s = sorted(beans)
    n = len(s)
    return sum(s) - max(x * (n - i) for i, x in enumerate(s))
