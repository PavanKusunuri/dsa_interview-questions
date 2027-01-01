def min_flip_operations(s: str, k: int) -> int:
    n, zeros = len(s), s.count("0")
    if not zeros:
        return 0
    for m in range(1, 2 * n + 3):
        flips = m * k
        odd = m if m % 2 else m - 1
        even = m - 1 if m % 2 else m
        if flips >= zeros and (flips - zeros) % 2 == 0 and flips <= zeros * odd + (n - zeros) * even:
            return m
    return -1
