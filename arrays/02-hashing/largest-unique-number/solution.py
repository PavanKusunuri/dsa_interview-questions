from collections import Counter

def largest_unique_number(nums):
    return max((x for x, c in Counter(nums).items() if c == 1), default=-1)
