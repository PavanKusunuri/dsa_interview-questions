def is_middle_element_unique(nums: list[int]) -> bool:
    return nums.count(nums[len(nums) // 2]) == 1
