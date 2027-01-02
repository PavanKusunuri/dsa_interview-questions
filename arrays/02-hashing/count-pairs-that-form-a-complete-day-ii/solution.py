from collections import Counter
from math import comb

def count_complete_day_pairs(hours: list[int]) -> int:
    count = Counter(h % 24 for h in hours)
    total = comb(count[0], 2) + comb(count[12], 2)
    return total + sum(count[r] * count[24 - r] for r in range(1, 12))
