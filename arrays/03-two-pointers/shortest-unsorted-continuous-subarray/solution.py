from math import inf

def find_unsorted_subarray(nums: list[int]) -> int:
    n = len(nums)
    left, right = 0, -1
    high, low = -inf, inf
    for i in range(n):
        high = max(high, nums[i])
        if nums[i] < high:
            right = i
        low = min(low, nums[n - 1 - i])
        if nums[n - 1 - i] > low:
            left = n - 1 - i
    return right - left + 1 if right >= 0 else 0
