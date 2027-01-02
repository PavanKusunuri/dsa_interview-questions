def count_digit_occurrences(nums: list[int], digit: int) -> int:
    return sum(str(x).count(str(digit)) for x in nums)
