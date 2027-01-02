def minimum_right_shifts(nums: list[int]) -> int:
    n = len(nums)
    drops = [i for i in range(n) if nums[i] > nums[(i + 1) % n]]
    if len(drops) > 1:
        return -1
    return n - 1 - drops[0] if drops else 0
