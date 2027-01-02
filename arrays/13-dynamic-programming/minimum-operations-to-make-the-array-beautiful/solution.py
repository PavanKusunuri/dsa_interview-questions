from math import inf

def min_operations(nums):
    top = 2 * max(nums)
    best = [v - nums[0] if v >= nums[0] else inf for v in range(top + 1)]
    for x in nums[1:]:
        following = [inf] * (top + 1)
        for previous in range(1, top + 1):
            if best[previous] == inf:
                continue
            for v in range(previous, top + 1, previous):
                if v >= x:
                    following[v] = min(following[v], best[previous] + v - x)
        best = following
    return min(best)
