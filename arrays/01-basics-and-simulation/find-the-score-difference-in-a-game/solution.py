def score_difference(nums: list[int]) -> int:
    sign, total = 1, 0
    for i, x in enumerate(nums):
        if x % 2:
            sign = -sign
        if i % 6 == 5:
            sign = -sign
        total += sign * x
    return total
