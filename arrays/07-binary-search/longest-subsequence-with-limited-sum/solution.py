from bisect import bisect_right
from itertools import accumulate

def answer_queries(nums: list[int], queries: list[int]) -> list[int]:
    prefix = list(accumulate(sorted(nums)))
    return [bisect_right(prefix, q) for q in queries]
