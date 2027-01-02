def reverse_subarrays(nums, k):
    size = len(nums) // k
    result = []
    for start in range(0, len(nums), size):
        result += nums[start:start + size][::-1]
    return result
