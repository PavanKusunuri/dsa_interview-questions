def rearrange_array(nums: list[int]) -> list[int]:
    s = sorted(nums)
    half = (len(s) + 1) // 2
    result = [0] * len(s)
    result[::2], result[1::2] = s[:half], s[half:]
    return result
