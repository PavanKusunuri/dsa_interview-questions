from itertools import accumulate

def max_sum_range_query(nums: list[int], requests: list[list[int]]) -> int:
    diff = [0] * (len(nums) + 1)
    for start, end in requests:
        diff[start] += 1
        diff[end + 1] -= 1
    uses = sorted(accumulate(diff[:-1]))
    return sum(u * x for u, x in zip(uses, sorted(nums))) % (10**9 + 7)
