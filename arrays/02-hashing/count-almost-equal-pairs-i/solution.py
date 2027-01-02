from collections import Counter
from itertools import combinations

def count_pairs(nums: list[int]) -> int:
    seen = Counter()
    total = 0
    for x in nums:
        digits = list(f"{x:07d}")
        variants = {x}
        for i, j in combinations(range(7), 2):
            digits[i], digits[j] = digits[j], digits[i]
            variants.add(int("".join(digits)))
            digits[i], digits[j] = digits[j], digits[i]
        total += sum(seen[v] for v in variants)
        seen[x] += 1
    return total
