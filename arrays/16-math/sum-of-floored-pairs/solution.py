from itertools import accumulate

def sum_of_floored_pairs(nums: list[int]) -> int:
    top = max(nums)
    count = [0] * (top + 1)
    for x in nums:
        count[x] += 1
    prefix = list(accumulate(count))
    total = 0
    for v in range(1, top + 1):
        if count[v]:
            for start in range(v, top + 1, v):
                end = min(start + v - 1, top)
                total += count[v] * (start // v) * (prefix[end] - prefix[start - 1])
    return total % (10**9 + 7)
