from functools import lru_cache

def connect_two_groups(cost: list[list[int]]) -> int:
    n = len(cost[0])
    cheapest = [min(col) for col in zip(*cost)]

    @lru_cache(None)
    def best(i, mask):
        if i == len(cost):
            return sum(cheapest[j] for j in range(n) if not mask >> j & 1)
        return min(cost[i][j] + best(i + 1, mask | 1 << j) for j in range(n))

    return best(0, 0)
