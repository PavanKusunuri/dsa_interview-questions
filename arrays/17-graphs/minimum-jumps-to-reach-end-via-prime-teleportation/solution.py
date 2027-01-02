from collections import defaultdict
from math import isqrt

def min_jumps(nums: list[int]) -> int:
    top = max(nums)
    factor = list(range(top + 1))
    for p in range(isqrt(top), 1, -1):
        factor[p * p::p] = [p] * len(range(p * p, top + 1, p))
    targets = defaultdict(list)
    for i, x in enumerate(nums):
        while x > 1:
            p = factor[x]
            targets[p].append(i)
            while x % p == 0:
                x //= p
    n = len(nums)
    seen = [True] + [False] * (n - 1)
    level = [0]
    jumps = 0
    while level:
        following = []
        for i in level:
            if i == n - 1:
                return jumps
            x = nums[i]
            teleport = targets.pop(x, []) if x > 1 and factor[x] == x else []
            for j in (i - 1, i + 1, *teleport):
                if 0 <= j < n and not seen[j]:
                    seen[j] = True
                    following.append(j)
        level = following
        jumps += 1
