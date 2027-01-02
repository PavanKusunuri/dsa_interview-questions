from functools import lru_cache
from itertools import combinations, pairwise
from math import inf

def minimum_incompatibility(nums: list[int], k: int) -> int:
    nums = sorted(nums)
    n = len(nums)
    size = n // k

    @lru_cache(None)
    def best(mask):
        if mask == (1 << n) - 1:
            return 0
        free = [i for i in range(n) if not mask >> i & 1]
        first, result = free[0], inf
        for rest in combinations(free[1:], size - 1):
            group = (first,) + rest
            if all(nums[a] != nums[b] for a, b in pairwise(group)):
                used = mask
                for i in group:
                    used |= 1 << i
                result = min(result, nums[group[-1]] - nums[first] + best(used))
        return result

    answer = best(0)
    return answer if answer < inf else -1
