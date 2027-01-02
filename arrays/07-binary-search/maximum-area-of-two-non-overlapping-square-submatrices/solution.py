from math import inf

def max_area(mat: list[list[int]]) -> int:
    m, n = len(mat), len(mat[0])
    side = [[0] * (n + 1) for _ in range(m + 1)]
    for r in range(m):
        for c in range(n):
            if mat[r][c]:
                side[r + 1][c + 1] = 1 + min(side[r][c], side[r][c + 1], side[r + 1][c])

    def fits(k):
        top = left = inf
        bottom = right = -inf
        for r in range(1, m + 1):
            for c in range(1, n + 1):
                if side[r][c] >= k:
                    top, bottom = min(top, r), max(bottom, r)
                    left, right = min(left, c), max(right, c)
        return bottom - top >= k or right - left >= k

    low, high = 0, min(m, n)
    while low < high:
        mid = (low + high + 1) // 2
        if fits(mid):
            low = mid
        else:
            high = mid - 1
    return low * low
