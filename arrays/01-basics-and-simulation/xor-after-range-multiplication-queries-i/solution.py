from functools import reduce

def xor_after_queries(nums: list[int], queries: list[list[int]]) -> int:
    a = nums[:]
    for left, right, step, v in queries:
        for i in range(left, right + 1, step):
            a[i] = a[i] * v % (10**9 + 7)
    return reduce(lambda x, y: x ^ y, a)
