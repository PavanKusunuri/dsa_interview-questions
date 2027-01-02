def max_subarrays(nums: list[int]) -> int:
    current, pieces = -1, 0
    for x in nums:
        current &= x
        if not current:
            pieces += 1
            current = -1
    return max(1, pieces)
