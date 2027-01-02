def minimum_operations(nums):
    left, right = 0, len(nums) - 1
    a, b = nums[left], nums[right]
    merges = 0
    while left < right:
        if a == b:
            left += 1
            right -= 1
            a, b = nums[left], nums[right]
        elif a < b:
            left += 1
            a += nums[left]
            merges += 1
        else:
            right -= 1
            b += nums[right]
            merges += 1
    return merges
