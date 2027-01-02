def maximums_spliced_array(nums1: list[int], nums2: list[int]) -> int:
    def score(a, b):
        best = current = 0
        for x, y in zip(a, b):
            current = max(0, current + y - x)
            best = max(best, current)
        return sum(a) + best

    return max(score(nums1, nums2), score(nums2, nums1))
