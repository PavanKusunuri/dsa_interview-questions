from math import inf

def maximum_alternating_subarray_sum(nums):
    plus = minus = best = -inf
    for x in nums:
        plus, minus = max(x, minus + x), plus - x
        best = max(best, plus, minus)
    return best
