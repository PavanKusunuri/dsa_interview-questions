def min_operations(nums: list[int]) -> int:
    increments = sum(bin(x).count("1") for x in nums)
    return increments + max(0, max(nums).bit_length() - 1)
