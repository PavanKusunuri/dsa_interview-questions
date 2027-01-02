def sort_even_odd(nums: list[int]) -> list[int]:
    result = nums[:]
    result[::2] = sorted(nums[::2])
    result[1::2] = sorted(nums[1::2], reverse=True)
    return result
