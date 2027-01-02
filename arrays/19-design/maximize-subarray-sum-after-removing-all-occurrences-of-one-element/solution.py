from collections import defaultdict

def max_subarray_sum(nums: list[int]) -> int:
    if max(nums) <= 0:
        return max(nums)
    size = 1
    while size < len(nums):
        size *= 2
    empty = (0, 0, 0, 0)

    def leaf(x):
        p = max(x, 0)
        return (x, p, p, p)

    def join(a, b):
        return (
            a[0] + b[0],
            max(a[1], a[0] + b[1]),
            max(b[2], b[0] + a[2]),
            max(a[3], b[3], a[2] + b[1]),
        )

    tree = [empty] * (2 * size)
    for i, x in enumerate(nums):
        tree[size + i] = leaf(x)
    for i in range(size - 1, 0, -1):
        tree[i] = join(tree[2 * i], tree[2 * i + 1])

    def assign(i, node):
        i += size
        tree[i] = node
        while i > 1:
            i //= 2
            tree[i] = join(tree[2 * i], tree[2 * i + 1])

    positions = defaultdict(list)
    for i, x in enumerate(nums):
        if x < 0:
            positions[x].append(i)
    best = tree[1][3]
    for x, where in positions.items():
        for i in where:
            assign(i, empty)
        best = max(best, tree[1][3])
        for i in where:
            assign(i, leaf(x))
    return best
