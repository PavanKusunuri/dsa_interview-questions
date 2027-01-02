def max_strength(nums: list[int]) -> int:
    high = low = nums[0]
    for x in nums[1:]:
        options = (high, low, x, high * x, low * x)
        high, low = max(options), min(options)
    return high
