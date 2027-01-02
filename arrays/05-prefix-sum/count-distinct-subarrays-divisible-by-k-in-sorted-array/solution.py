from collections import Counter
from itertools import groupby

def num_good_subarrays(nums: list[int], k: int) -> int:
    seen = Counter({0: 1})
    remainder = total = 0
    for x in nums:
        remainder = (remainder + x) % k
        total += seen[remainder]
        seen[remainder] += 1
    for value, group in groupby(nums):
        length = len(list(group))
        total -= sum(length - size for size in range(1, length + 1) if size * value % k == 0)
    return total
