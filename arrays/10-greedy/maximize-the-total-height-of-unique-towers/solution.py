from math import inf

def maximum_total_sum(maximumHeight: list[int]) -> int:
    total, current = 0, inf
    for h in sorted(maximumHeight, reverse=True):
        current = min(h, current - 1)
        if current <= 0:
            return -1
        total += current
    return total
