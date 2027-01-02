def maximum_set_size(nums1: list[int], nums2: list[int]) -> int:
    a, b = set(nums1), set(nums2)
    shared = len(a & b)
    half = len(nums1) // 2
    first = min(len(a) - shared, half)
    second = min(len(b) - shared, half)
    return first + second + min(shared, 2 * half - first - second)
