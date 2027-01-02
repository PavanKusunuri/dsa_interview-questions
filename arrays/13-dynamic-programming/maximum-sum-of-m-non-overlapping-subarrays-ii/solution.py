from collections import deque
from itertools import accumulate
from math import inf

def maximum_sum(nums: list[int], m: int, l: int, r: int) -> int:
    n = len(nums)
    prefix = [0, *accumulate(nums)]
    base = n + 1

    def sweep(penalty):
        """Best (value - penalty * used, used), preferring fewer subarrays."""
        score = [0] * (n + 1)
        window = deque()
        for i in range(1, n + 1):
            j = i - l
            if j >= 0:
                key = score[j] - prefix[j] * base
                while window and window[-1][1] <= key:
                    window.pop()
                window.append((j, key))
            while window and window[0][0] < i - r:
                window.popleft()
            score[i] = score[i - 1]
            if window:
                score[i] = max(score[i], window[0][1] + (prefix[i] - penalty) * base - 1)
        used = -score[n] % base
        return (score[n] + used) // base, used

    single = -inf
    window = deque()
    for i in range(l, n + 1):
        while window and prefix[window[-1]] >= prefix[i - l]:
            window.pop()
        window.append(i - l)
        if window[0] < i - r:
            window.popleft()
        single = max(single, prefix[i] - prefix[window[0]])
    if single <= 0:
        return single
    value, used = sweep(0)
    if used <= m:
        return value
    low, high = 1, 10**10
    while low < high:
        mid = (low + high) // 2
        if sweep(mid)[1] <= m:
            high = mid
        else:
            low = mid + 1
    return sweep(low)[0] + low * m
