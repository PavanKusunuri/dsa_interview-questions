def minimum_time(s: str) -> int:
    n = len(s)
    left, best = 0, n
    for i, c in enumerate(s):
        if c == "1":
            left = min(left + 2, i + 1)
        best = min(best, left + n - 1 - i)
    return best
