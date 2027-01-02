from collections import Counter

def beautiful_subarrays(nums: list[int]) -> int:
    seen = Counter([0])
    mask = total = 0
    for v in nums:
        mask ^= v
        total += seen[mask]
        seen[mask] += 1
    return total
