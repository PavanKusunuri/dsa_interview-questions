from math import inf

def max_score(nums1: list[int], nums2: list[int], k: int) -> int:
    n, m = len(nums1), len(nums2)
    best = [[0] * (m + 1) for _ in range(n + 1)]
    for _ in range(k):
        grown = [[-inf] * (m + 1) for _ in range(n + 1)]
        for i, a in enumerate(nums1, 1):
            above, row, before = grown[i - 1], grown[i], best[i - 1]
            for j, b in enumerate(nums2, 1):
                v = before[j - 1] + a * b
                if above[j] > v:
                    v = above[j]
                if row[j - 1] > v:
                    v = row[j - 1]
                row[j] = v
        best = grown
    return best[n][m]
