from bisect import bisect_left

def smaller_numbers_than_current(nums: list[int]) -> list[int]:
    s = sorted(nums)
    return [bisect_left(s, x) for x in nums]
