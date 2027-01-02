from functools import reduce

def result_array(nums: list[int], k: int, queries: list[list[int]]) -> list[int]:
    size = 1
    while size < len(nums):
        size *= 2
    empty = (1 % k, [0] * k)

    def leaf(x):
        counts = [0] * k
        counts[x % k] = 1
        return (x % k, counts)

    def join(a, b):
        counts = a[1][:]
        for r, count in enumerate(b[1]):
            counts[a[0] * r % k] += count
        return (a[0] * b[0] % k, counts)

    tree = [empty] * (2 * size)
    for i, x in enumerate(nums):
        tree[size + i] = leaf(x)
    for i in range(size - 1, 0, -1):
        tree[i] = join(tree[2 * i], tree[2 * i + 1])
    result = []
    for index, value, start, x in queries:
        i = size + index
        tree[i] = leaf(value)
        while i > 1:
            i //= 2
            tree[i] = join(tree[2 * i], tree[2 * i + 1])
        left, right = [], []
        low, high = size + start, 2 * size
        while low < high:
            if low & 1:
                left.append(tree[low])
                low += 1
            if high & 1:
                high -= 1
                right.append(tree[high])
            low //= 2
            high //= 2
        result.append(reduce(join, left + right[::-1], empty)[1][x])
    return result
