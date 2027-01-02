from math import inf

def max_score(a: list[int], b: list[int]) -> int:
    best = [-inf] * 4
    for x in b:
        for j in range(3, -1, -1):
            best[j] = max(best[j], (best[j - 1] if j else 0) + a[j] * x)
    return best[3]
