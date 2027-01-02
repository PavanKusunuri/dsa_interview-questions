def wiggle_sort(nums):
    for i in range(len(nums) - 1):
        if (nums[i] > nums[i + 1]) == (i % 2 == 0) and nums[i] != nums[i + 1]:
            nums[i], nums[i + 1] = nums[i + 1], nums[i]
