def min_operations_to_equal(s1: str, s2: str, x: int) -> int:
    where = [i for i, (a, b) in enumerate(zip(s1, s2)) if a != b]
    m = len(where)
    if m % 2:
        return -1
    if not m:
        return 0
    before, current = 0, x
    for i in range(1, m):
        before, current = current, min(current + x, before + 2 * (where[i] - where[i - 1]))
    return current // 2
