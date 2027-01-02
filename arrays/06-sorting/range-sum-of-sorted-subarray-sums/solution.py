from itertools import accumulate

def range_sum(nums: list[int], n: int, left: int, right: int) -> int:
    sums = []
    for i in range(n):
        sums.extend(accumulate(nums[i:]))
    sums.sort()
    return sum(sums[left - 1:right]) % (10**9 + 7)
