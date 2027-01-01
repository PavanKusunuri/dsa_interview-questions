def minimum_score(s: str, t: str) -> int:
    m = len(t)
    suffix = [-1] * m
    i = len(s) - 1
    for j in range(m - 1, -1, -1):
        while i >= 0 and s[i] != t[j]:
            i -= 1
        suffix[j] = i
        i -= 1
    k = next((j for j in range(m) if suffix[j] >= 0), m)
    best, i = k, 0
    for j in range(m):
        while i < len(s) and s[i] != t[j]:
            i += 1
        if i == len(s):
            break
        k = max(k, j + 1)
        while k < m and suffix[k] <= i:
            k += 1
        best = min(best, k - j - 1)
        i += 1
    return best
