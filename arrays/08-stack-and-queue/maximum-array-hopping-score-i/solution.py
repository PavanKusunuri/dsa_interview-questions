def max_score(nums):
    best = total = 0
    for x in reversed(nums[1:]):
        best = max(best, x)
        total += best
    return total
