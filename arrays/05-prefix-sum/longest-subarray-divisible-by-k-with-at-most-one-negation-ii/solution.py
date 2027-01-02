from math import inf

def longest_subarray(nums: list[int], k: int) -> int:
    first = {0: 0}
    starts = [(0, 0)]
    handled = {}
    reach = [inf] * k
    prefix = best = 0
    for j, x in enumerate(nums):
        r = 2 * x % k
        for at in range(handled.get(r, 0), len(starts)):
            value, i = starts[at]
            s = (value + r) % k
            if i < reach[s]:
                reach[s] = i
        handled[r] = len(starts)
        prefix = (prefix + x) % k
        start = min(reach[prefix], first.get(prefix, inf))
        if start <= j:
            best = max(best, j + 1 - start)
        if prefix not in first:
            first[prefix] = j + 1
            starts.append((prefix, j + 1))
    return best
