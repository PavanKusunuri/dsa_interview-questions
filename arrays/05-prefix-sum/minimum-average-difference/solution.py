from math import inf

def minimum_average_difference(nums: list[int]) -> int:
    n, total, left = len(nums), sum(nums), 0
    best, index = inf, 0
    for i, x in enumerate(nums):
        left += x
        right = (total - left) // (n - i - 1) if i < n - 1 else 0
        difference = abs(left // (i + 1) - right)
        if difference < best:
            best, index = difference, i
    return index
