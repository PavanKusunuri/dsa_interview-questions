def move_zeroes(nums: list[int]) -> None:
    write = 0
    for i, x in enumerate(nums):
        if x:
            nums[write], nums[i] = x, nums[write]
            write += 1
