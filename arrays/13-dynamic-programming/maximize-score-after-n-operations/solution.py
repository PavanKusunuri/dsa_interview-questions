from functools import lru_cache
from itertools import combinations
from math import gcd

def max_score(nums: list[int]) -> int:
    size = len(nums)
    g = [[gcd(a, b) for b in nums] for a in nums]

    @lru_cache(None)
    def best(mask):
        free = [i for i in range(size) if not mask >> i & 1]
        if not free:
            return 0
        step = (size - len(free)) // 2 + 1
        return max(step * g[i][j] + best(mask | 1 << i | 1 << j) for i, j in combinations(free, 2))

    return best(0)
