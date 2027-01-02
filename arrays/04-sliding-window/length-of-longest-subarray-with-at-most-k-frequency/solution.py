from collections import Counter

def max_subarray_length(nums: list[int], k: int) -> int:
    count = Counter()
    left = best = 0
    for right, x in enumerate(nums):
        count[x] += 1
        while count[x] > k:
            count[nums[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
