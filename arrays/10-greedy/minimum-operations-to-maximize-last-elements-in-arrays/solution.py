from math import inf

def min_operations(nums1: list[int], nums2: list[int]) -> int:
    def cost(a, b, used):
        for x, y in zip(nums1[:-1], nums2[:-1]):
            if x <= a and y <= b:
                continue
            if y > a or x > b:
                return inf
            used += 1
        return used

    best = min(cost(nums1[-1], nums2[-1], 0), cost(nums2[-1], nums1[-1], 1))
    return -1 if best == inf else best
