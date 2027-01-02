def number_of_pairs(nums1: list[int], nums2: list[int], diff: int) -> int:
    size = 60002
    tree = [0] * size
    total = 0
    for a, b in zip(nums1, nums2):
        i = a - b + diff + 30001
        while i:
            total += tree[i]
            i &= i - 1
        i = a - b + 30001
        while i < size:
            tree[i] += 1
            i += i & -i
    return total
