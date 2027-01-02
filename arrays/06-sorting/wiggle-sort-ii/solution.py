def wiggle_sort(nums: list[int]) -> None:
    ordered = sorted(nums)
    half = (len(nums) + 1) // 2
    nums[::2] = ordered[:half][::-1]
    nums[1::2] = ordered[half:][::-1]
