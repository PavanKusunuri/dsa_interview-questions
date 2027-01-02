from collections import deque
from itertools import accumulate
from math import inf

def maximum_sum(nums: list[int], m: int, l: int, r: int) -> int:
    n = len(nums)
    prefix = [0, *accumulate(nums)]
    previous = [0] * (n + 1)
    best = -inf
    for _ in range(m):
        current = [-inf] * (n + 1)
        window = deque()
        for i in range(1, n + 1):
            j = i - l
            if j >= 0:
                key = previous[j] - prefix[j]
                while window and window[-1][1] <= key:
                    window.pop()
                window.append((j, key))
            while window and window[0][0] < i - r:
                window.popleft()
            current[i] = current[i - 1]
            if window:
                current[i] = max(current[i], window[0][1] + prefix[i])
        best = max(best, current[n])
        previous = current
    return best
