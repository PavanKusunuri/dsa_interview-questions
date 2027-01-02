def max_operations(nums: list[int]) -> int:
    total = nums[0] + nums[1]
    count = 0
    for i in range(0, len(nums) - 1, 2):
        if nums[i] + nums[i + 1] != total:
            break
        count += 1
    return count
