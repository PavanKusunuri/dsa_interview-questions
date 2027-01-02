from bisect import bisect_left, bisect_right

def kth_smallest_product(nums1: list[int], nums2: list[int], k: int) -> int:
    m = len(nums2)

    def count(limit):
        total = 0
        for x in nums1:
            if x > 0:
                total += bisect_right(nums2, limit // x)
            elif x < 0:
                total += m - bisect_left(nums2, -(limit // -x))
            elif limit >= 0:
                total += m
        return total

    low, high = -10**10, 10**10
    while low < high:
        mid = (low + high) // 2
        if count(mid) >= k:
            high = mid
        else:
            low = mid + 1
    return low
