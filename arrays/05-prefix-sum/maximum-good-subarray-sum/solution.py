from math import inf

def maximum_subarray_sum(nums: list[int], k: int) -> int:
    lowest = {}
    prefix, best = 0, -inf
    for x in nums:
        lowest[x] = min(lowest.get(x, inf), prefix)
        prefix += x
        for partner in (x - k, x + k):
            if partner in lowest:
                best = max(best, prefix - lowest[partner])
    return 0 if best == -inf else best
