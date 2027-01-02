from bisect import bisect_left

def max_distance(side: int, points: list[list[int]], k: int) -> int:
    def along(x, y):
        if x == 0:
            return y
        if y == side:
            return side + x
        if x == side:
            return 3 * side - y
        return 4 * side - x

    p = sorted(along(x, y) for x, y in points)
    n, length = len(p), 4 * side

    def fits(d):
        for start in range(n):
            at = start
            for _ in range(k - 1):
                at = bisect_left(p, p[at] + d, at + 1)
                if at == n:
                    break
            else:
                if p[start] + length - p[at] >= d:
                    return True
            if p[start] >= p[0] + d:
                break
        return False

    low, high = 1, side
    while low < high:
        mid = (low + high + 1) // 2
        if fits(mid):
            low = mid
        else:
            high = mid - 1
    return low
