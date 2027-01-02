from bisect import bisect_left
from collections import defaultdict

def solve_queries(nums: list[int], queries: list[int]) -> list[int]:
    n = len(nums)
    positions = defaultdict(list)
    for i, x in enumerate(nums):
        positions[x].append(i)
    result = []
    for q in queries:
        places = positions[nums[q]]
        if len(places) == 1:
            result.append(-1)
            continue
        at = bisect_left(places, q)
        left = (q - places[at - 1]) % n
        right = (places[(at + 1) % len(places)] - q) % n
        result.append(min(left, right))
    return result
