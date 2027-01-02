from collections import Counter
from math import gcd

def count_pairs(nums: list[int], k: int) -> int:
    seen = Counter()
    total = 0
    for x in nums:
        g = gcd(x, k)
        total += sum(c for other, c in seen.items() if g * other % k == 0)
        seen[g] += 1
    return total
