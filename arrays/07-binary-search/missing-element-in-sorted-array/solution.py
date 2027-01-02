def missing_element(nums, k):
    low, high = 0, len(nums) - 1
    while low < high:
        mid = (low + high + 1) // 2
        if nums[mid] - nums[0] - mid < k:
            low = mid
        else:
            high = mid - 1
    return nums[0] + k + low
