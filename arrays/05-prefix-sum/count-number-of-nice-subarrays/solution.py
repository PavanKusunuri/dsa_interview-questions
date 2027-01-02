from collections import Counter

def number_of_subarrays(nums: list[int], k: int) -> int:
    seen = Counter({0: 1})
    odds = count = 0
    for x in nums:
        odds += x & 1
        count += seen[odds - k]
        seen[odds] += 1
    return count
