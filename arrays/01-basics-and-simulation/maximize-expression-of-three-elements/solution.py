def maximize_expression_of_three(nums: list[int]) -> int:
    s = sorted(nums)
    return s[-1] + s[-2] - s[0]
