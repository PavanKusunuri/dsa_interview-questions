from itertools import pairwise

def minimum_pair_removal(nums: list[int]) -> int:
    a = nums[:]
    operations = 0
    while any(x > y for x, y in pairwise(a)):
        i = min(range(len(a) - 1), key=lambda i: a[i] + a[i + 1])
        a[i:i + 2] = [a[i] + a[i + 1]]
        operations += 1
    return operations
