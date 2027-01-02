from functools import lru_cache

def min_score_triangulation(values: list[int]) -> int:
    @lru_cache(None)
    def best(i, j):
        return min((best(i, k) + best(k, j) + values[i] * values[k] * values[j]
                    for k in range(i + 1, j)), default=0)

    return best(0, len(values) - 1)
