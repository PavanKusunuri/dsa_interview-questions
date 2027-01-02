from itertools import accumulate
from math import inf

def binary_searchable_numbers(nums):
    smallest_after = list(accumulate(reversed(nums), min))[::-1]
    largest = -inf
    count = 0
    for i, x in enumerate(nums):
        largest = max(largest, x)
        count += x == largest and x == smallest_after[i]
    return count
