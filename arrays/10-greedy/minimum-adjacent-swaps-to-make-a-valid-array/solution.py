def minimum_swaps(nums):
    low = nums.index(min(nums))
    high = len(nums) - 1 - nums[::-1].index(max(nums))
    if low == high:
        return 0
    return low + len(nums) - 1 - high - (low > high)
