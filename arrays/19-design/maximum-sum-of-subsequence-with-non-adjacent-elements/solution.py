def maximum_sum_subsequence(nums: list[int], queries: list[list[int]]) -> int:
    size = 1
    while size < len(nums):
        size *= 2
    tree = [(0, 0, 0, 0)] * (2 * size)

    def join(a, b):
        return (
            max(a[0] + b[2], a[1] + b[0]),
            max(a[0] + b[3], a[1] + b[1]),
            max(a[2] + b[2], a[3] + b[0]),
            max(a[2] + b[3], a[3] + b[1]),
        )

    for i, x in enumerate(nums):
        tree[size + i] = (0, 0, 0, max(0, x))
    for i in range(size - 1, 0, -1):
        tree[i] = join(tree[2 * i], tree[2 * i + 1])
    total = 0
    for position, x in queries:
        i = size + position
        tree[i] = (0, 0, 0, max(0, x))
        i //= 2
        while i:
            tree[i] = join(tree[2 * i], tree[2 * i + 1])
            i //= 2
        total += tree[1][3]
    return total % (10**9 + 7)
