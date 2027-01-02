from math import inf

def max_sum_after_operation(nums):
    plain = squared = 0
    best = -inf
    for x in nums:
        squared = max(x * x, plain + x * x, squared + x)
        plain = max(x, plain + x)
        best = max(best, squared)
    return best
