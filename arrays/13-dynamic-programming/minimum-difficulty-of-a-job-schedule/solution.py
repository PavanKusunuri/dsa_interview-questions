from math import inf

def min_difficulty(job_difficulty: list[int], d: int) -> int:
    n = len(job_difficulty)
    if n < d:
        return -1
    best = [0] + [inf] * n
    for _ in range(d):
        following = [inf] * (n + 1)
        for end in range(1, n + 1):
            hardest = 0
            for start in range(end - 1, -1, -1):
                hardest = max(hardest, job_difficulty[start])
                following[end] = min(following[end], best[start] + hardest)
        best = following
    return best[n]
