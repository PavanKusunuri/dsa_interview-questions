from bisect import bisect_left

def maximum_sum_queries(nums1: list[int], nums2: list[int], queries: list[list[int]]) -> list[int]:
    points = sorted(zip(nums1, nums2), reverse=True)
    result = [-1] * len(queries)
    seconds, sums = [], []
    j = 0
    for i in sorted(range(len(queries)), key=lambda i: -queries[i][0]):
        x, y = queries[i]
        while j < len(points) and points[j][0] >= x:
            a, b = points[j]
            if not seconds or b > seconds[-1]:
                while sums and sums[-1] <= a + b:
                    sums.pop()
                    seconds.pop()
                seconds.append(b)
                sums.append(a + b)
            j += 1
        at = bisect_left(seconds, y)
        if at < len(seconds):
            result[i] = sums[at]
    return result
