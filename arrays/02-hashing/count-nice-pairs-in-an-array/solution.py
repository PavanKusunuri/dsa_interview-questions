from collections import Counter

def count_nice_pairs(nums: list[int]) -> int:
    seen = Counter()
    total = 0
    for x in nums:
        key = x - int(str(x)[::-1])
        total += seen[key]
        seen[key] += 1
    return total % (10**9 + 7)
