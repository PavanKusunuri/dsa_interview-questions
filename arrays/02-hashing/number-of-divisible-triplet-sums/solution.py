from collections import Counter

def divisible_triplet_count(nums, d):
    seen = Counter()
    total = 0
    for j, x in enumerate(nums):
        for y in nums[j + 1:]:
            total += seen[(-x - y) % d]
        seen[x % d] += 1
    return total
