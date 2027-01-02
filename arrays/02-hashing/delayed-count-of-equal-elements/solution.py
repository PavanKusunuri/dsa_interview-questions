from collections import Counter

def delayed_count(nums, k):
    n = len(nums)
    later = Counter()
    result = [0] * n
    for i in range(n - 1, -1, -1):
        if i + k + 1 < n:
            later[nums[i + k + 1]] += 1
        result[i] = later[nums[i]]
    return result
