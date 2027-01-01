from functools import lru_cache

def possibly_equals(s1: str, s2: str) -> bool:
    n, m = len(s1), len(s2)

    @lru_cache(maxsize=None)
    def solve(i: int, j: int, diff: int) -> bool:
        if i == n and j == m:
            return diff == 0
        if i < n and s1[i].isdigit():
            k = i
            while k < n and s1[k].isdigit():
                k += 1
                if solve(k, j, diff + int(s1[i:k])):
                    return True
            return False
        if j < m and s2[j].isdigit():
            k = j
            while k < m and s2[k].isdigit():
                k += 1
                if solve(i, k, diff - int(s2[j:k])):
                    return True
            return False
        if diff > 0:
            return j < m and solve(i, j + 1, diff - 1)
        if diff < 0:
            return i < n and solve(i + 1, j, diff + 1)
        return i < n and j < m and s1[i] == s2[j] and solve(i + 1, j + 1, 0)

    return solve(0, 0, 0)
