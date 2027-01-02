from math import inf

def max_sum_div_three(nums: list[int]) -> int:
    best = [0, -inf, -inf]
    for x in nums:
        for total in best[:]:
            candidate = total + x
            if candidate > -inf:
                best[candidate % 3] = max(best[candidate % 3], candidate)
    return best[0]
