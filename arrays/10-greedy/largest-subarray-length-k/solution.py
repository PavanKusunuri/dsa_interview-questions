def largest_subarray(nums, k):
    start = max(range(len(nums) - k + 1), key=nums.__getitem__)
    return nums[start:start + k]
