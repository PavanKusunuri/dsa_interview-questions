from math import inf

def beautiful_pair(nums1, nums2):
    points = sorted((x, y, i) for i, (x, y) in enumerate(zip(nums1, nums2)))

    def solve(low, high):
        if high - low < 2:
            return (inf, -1, -1)
        mid = (low + high) // 2
        middle = points[mid][0]
        best = min(solve(low, mid), solve(mid, high))
        strip = sorted((p for p in points[low:high] if abs(p[0] - middle) <= best[0]), key=lambda p: p[1])
        for a, (x, y, i) in enumerate(strip):
            for u, v, j in strip[a + 1:]:
                if v - y > best[0]:
                    break
                best = min(best, (abs(x - u) + v - y, min(i, j), max(i, j)))
        return best

    first = {}
    duplicate = None
    for i, point in enumerate(zip(nums1, nums2)):
        if point in first:
            candidate = [first[point], i]
            duplicate = min(duplicate, candidate) if duplicate else candidate
        else:
            first[point] = i
    if duplicate:
        return duplicate
    return list(solve(0, len(points))[1:])
