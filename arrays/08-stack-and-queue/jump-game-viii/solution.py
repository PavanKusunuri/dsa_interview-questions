from math import inf

def min_cost(nums, costs):
    n = len(nums)
    best = [0] + [inf] * (n - 1)
    rising, falling = [], []
    for j, x in enumerate(nums):
        while rising and nums[rising[-1]] <= x:
            best[j] = min(best[j], best[rising.pop()] + costs[j])
        while falling and nums[falling[-1]] > x:
            best[j] = min(best[j], best[falling.pop()] + costs[j])
        rising.append(j)
        falling.append(j)
    return best[-1]
