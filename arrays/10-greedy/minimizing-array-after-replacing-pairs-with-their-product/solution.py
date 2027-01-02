def min_array_length(nums, k):
    if 0 in nums:
        return 1
    parts = 1
    current = nums[0]
    for x in nums[1:]:
        if current * x <= k:
            current *= x
        else:
            parts += 1
            current = x
    return parts
