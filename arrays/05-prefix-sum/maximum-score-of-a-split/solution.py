from math import inf

def maximum_score(nums: list[int]) -> int:
    prefix = sum(nums)
    smallest, best = inf, -inf
    for i in range(len(nums) - 1, 0, -1):
        prefix -= nums[i]
        smallest = min(smallest, nums[i])
        best = max(best, prefix - smallest)
    return best
