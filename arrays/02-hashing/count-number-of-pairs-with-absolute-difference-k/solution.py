from collections import Counter

def count_k_difference(nums: list[int], k: int) -> int:
    seen = Counter()
    total = 0
    for x in nums:
        total += seen[x - k] + seen[x + k]
        seen[x] += 1
    return total
