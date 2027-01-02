def min_bitwise_array(nums: list[int]) -> list[int]:
    return [-1 if p == 2 else p - (((p + 1) & -(p + 1)) >> 1) for p in nums]
