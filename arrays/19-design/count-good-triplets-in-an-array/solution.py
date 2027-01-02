def good_triplets(nums1: list[int], nums2: list[int]) -> int:
    n = len(nums1)
    position = [0] * n
    for i, v in enumerate(nums2):
        position[v] = i
    tree = [0] * (n + 1)
    total = 0
    for i, v in enumerate(nums1):
        p = position[v]
        smaller, j = 0, p
        while j:
            smaller += tree[j]
            j &= j - 1
        total += smaller * ((n - 1 - p) - (i - smaller))
        j = p + 1
        while j <= n:
            tree[j] += 1
            j += j & -j
    return total
