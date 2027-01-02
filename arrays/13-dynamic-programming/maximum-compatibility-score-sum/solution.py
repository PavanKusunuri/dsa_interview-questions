from functools import lru_cache

def max_compatibility_sum(students: list[list[int]], mentors: list[list[int]]) -> int:
    m = len(students)
    score = [[sum(a == b for a, b in zip(s, t)) for t in mentors] for s in students]

    @lru_cache(None)
    def best(mask):
        i = bin(mask).count("1")
        if i == m:
            return 0
        return max(score[i][j] + best(mask | 1 << j) for j in range(m) if not mask >> j & 1)

    return best(0)
