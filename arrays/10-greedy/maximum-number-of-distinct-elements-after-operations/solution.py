from math import inf

def max_distinct_elements(nums: list[int], k: int) -> int:
    count, last = 0, -inf
    for x in sorted(nums):
        value = max(x - k, last + 1)
        if value <= x + k:
            count += 1
            last = value
    return count
