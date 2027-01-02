from math import inf

def partition_array(nums: list[int], k: int) -> int:
    groups, low = 0, -inf
    for x in sorted(nums):
        if x - low > k:
            groups, low = groups + 1, x
    return groups
