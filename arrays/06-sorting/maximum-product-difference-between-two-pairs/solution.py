def max_product_difference(nums: list[int]) -> int:
    s = sorted(nums)
    return s[-1] * s[-2] - s[0] * s[1]
