def largest_even_sum(nums, k):
    a = sorted(nums, reverse=True)
    chosen, rest = a[:k], a[k:]
    total = sum(chosen)
    if total % 2 == 0:
        return total
    best = -1
    for parity in (0, 1):
        out = next((x for x in reversed(chosen) if x % 2 == parity), None)
        incoming = next((x for x in rest if x % 2 != parity), None)
        if out is not None and incoming is not None:
            best = max(best, total - out + incoming)
    return best
