from bisect import bisect_left

def max_fixed_points(nums: list[int]) -> int:
    tails = []
    for _, v in sorted((i - v, v) for i, v in enumerate(nums) if v <= i):
        j = bisect_left(tails, v)
        tails[j:j + 1] = [v]
    return len(tails)
