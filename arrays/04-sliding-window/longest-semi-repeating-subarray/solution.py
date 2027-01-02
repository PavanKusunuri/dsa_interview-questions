from collections import Counter

def longest_subarray(nums, k):
    count = Counter()
    left = repeated = best = 0
    for right, x in enumerate(nums):
        count[x] += 1
        repeated += count[x] == 2
        while repeated > k:
            repeated -= count[nums[left]] == 2
            count[nums[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
