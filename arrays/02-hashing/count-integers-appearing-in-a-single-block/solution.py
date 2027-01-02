from collections import Counter
from itertools import groupby

def count_special_integers(nums: list[int]) -> int:
    blocks = Counter(x for x, _ in groupby(nums))
    return sum(c == 1 for c in blocks.values())
