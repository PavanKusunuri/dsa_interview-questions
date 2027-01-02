from math import gcd

def count_good_subseq(nums: list[int], p: int, queries: list[list[int]]) -> int:
    n = len(nums)
    a = nums[:]
    size = 1
    while size < n:
        size *= 2
    tree = [0] * (2 * size)
    count = 0
    for i, x in enumerate(a):
        if x % p == 0:
            tree[size + i] = x
            count += 1
    for i in range(size - 1, 0, -1):
        tree[i] = gcd(tree[2 * i], tree[2 * i + 1])

    def without(i):
        g, node = 0, size + i
        while node > 1:
            g = gcd(g, tree[node ^ 1])
            node //= 2
        return g

    result = 0
    for i, value in queries:
        count += (value % p == 0) - (a[i] % p == 0)
        a[i] = value
        node = size + i
        tree[node] = value if value % p == 0 else 0
        while node > 1:
            node //= 2
            tree[node] = gcd(tree[2 * node], tree[2 * node + 1])
        if tree[1] != p:
            continue
        if count < n or n > 7 or any(without(j) == p for j in range(n)):
            result += 1
    return result
