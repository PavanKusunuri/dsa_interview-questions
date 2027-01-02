from bisect import bisect_right
from collections import defaultdict
from itertools import accumulate

def count_arrays(digitSum: list[int]) -> int:
    MOD = 10**9 + 7
    groups = defaultdict(list)
    for v in range(5001):
        groups[sum(map(int, str(v)))].append(v)
    values, ways = [0], [1]
    for s in digitSum:
        now = groups.get(s, [])
        prefix = [0, *accumulate(ways)]
        ways = [prefix[bisect_right(values, v)] % MOD for v in now]
        values = now
        if not values:
            return 0
    return sum(ways) % MOD
