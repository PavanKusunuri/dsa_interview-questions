from collections import Counter

def count_good(nums: list[int], k: int) -> int:
    count = Counter()
    pairs = left = total = 0
    for x in nums:
        pairs += count[x]
        count[x] += 1
        while pairs >= k:
            count[nums[left]] -= 1
            pairs -= count[nums[left]]
            left += 1
        total += left
    return total
