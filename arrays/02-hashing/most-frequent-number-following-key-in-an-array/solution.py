from collections import Counter
from itertools import pairwise

def most_frequent(nums: list[int], key: int) -> int:
    count = Counter(b for a, b in pairwise(nums) if a == key)
    return max(count, key=count.get)
