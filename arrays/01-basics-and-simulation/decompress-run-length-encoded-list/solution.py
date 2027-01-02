def decompress_r_l_elist(nums: list[int]) -> list[int]:
    result = []
    for i in range(0, len(nums), 2):
        result += [nums[i + 1]] * nums[i]
    return result
