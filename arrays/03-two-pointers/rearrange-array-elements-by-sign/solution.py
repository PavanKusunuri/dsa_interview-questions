def rearrange_array(nums: list[int]) -> list[int]:
    result = [0] * len(nums)
    result[::2] = [x for x in nums if x > 0]
    result[1::2] = [x for x in nums if x < 0]
    return result
