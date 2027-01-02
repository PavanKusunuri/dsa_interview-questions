from itertools import pairwise

def or_array(nums):
    return [a | b for a, b in pairwise(nums)]
