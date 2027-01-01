def minimum_operations_special(num: str) -> int:
    n = len(num)
    best = n - ("0" in num)
    for first, second in ("00", "25", "50", "75"):
        j = num.rfind(second)
        i = num.rfind(first, 0, j) if j > 0 else -1
        if i >= 0:
            best = min(best, n - i - 2)
    return best
