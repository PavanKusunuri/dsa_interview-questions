from collections import Counter

def sum_digit_differences(nums: list[int]) -> int:
    n = len(nums)
    total = 0
    for column in zip(*map(str, nums)):
        total += (n * n - sum(c * c for c in Counter(column).values())) // 2
    return total
