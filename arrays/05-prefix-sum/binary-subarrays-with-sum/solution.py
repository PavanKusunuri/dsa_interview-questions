from collections import Counter

def num_subarrays_with_sum(nums: list[int], goal: int) -> int:
    seen = Counter({0: 1})
    total = count = 0
    for x in nums:
        total += x
        count += seen[total - goal]
        seen[total] += 1
    return count
