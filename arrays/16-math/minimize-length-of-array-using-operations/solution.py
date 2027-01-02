def minimum_array_length(nums: list[int]) -> int:
    low = min(nums)
    if any(x % low for x in nums):
        return 1
    return (nums.count(low) + 1) // 2
