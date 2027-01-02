from collections import deque
from itertools import accumulate
from math import inf

def shortest_subarray(nums: list[int], k: int) -> int:
    prefix = [0, *accumulate(nums)]
    starts = deque()
    best = inf
    for i, p in enumerate(prefix):
        while starts and p - prefix[starts[0]] >= k:
            best = min(best, i - starts.popleft())
        while starts and prefix[starts[-1]] >= p:
            starts.pop()
        starts.append(i)
    return best if best < inf else -1
