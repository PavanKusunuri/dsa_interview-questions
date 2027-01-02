def max_product(nums: list[int]) -> int:
    best = high = low = nums[0]
    for x in nums[1:]:
        options = (x, high * x, low * x)
        high, low = max(options), min(options)
        best = max(best, high)
    return best
