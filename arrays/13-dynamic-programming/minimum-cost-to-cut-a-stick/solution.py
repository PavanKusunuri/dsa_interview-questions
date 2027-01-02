from functools import lru_cache

def min_cost(n: int, cuts: list[int]) -> int:
    points = [0, *sorted(cuts), n]

    @lru_cache(None)
    def best(i, j):
        if j - i < 2:
            return 0
        return points[j] - points[i] + min(best(i, k) + best(k, j) for k in range(i + 1, j))

    return best(0, len(points) - 1)
