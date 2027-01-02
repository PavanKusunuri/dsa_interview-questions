def minimum_time(nums1: list[int], nums2: list[int], x: int) -> int:
    n = len(nums1)
    saved = [0] * (n + 1)
    for b, a in sorted(zip(nums2, nums1)):
        for j in range(n, 0, -1):
            saved[j] = max(saved[j], saved[j - 1] + a + j * b)
    start, growth = sum(nums1), sum(nums2)
    return next((t for t in range(n + 1) if start + t * growth - saved[t] <= x), -1)
