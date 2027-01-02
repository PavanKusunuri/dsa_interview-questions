def separate_digits(nums: list[int]) -> list[int]:
    return [int(d) for x in nums for d in str(x)]
