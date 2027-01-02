def max_count(m: int, n: int, ops: list[list[int]]) -> int:
    for a, b in ops:
        m, n = min(m, a), min(n, b)
    return m * n
