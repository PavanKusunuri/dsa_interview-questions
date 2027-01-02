def popcount_depth(nums: list[int], queries: list[list[int]]) -> list[int]:
    n = len(nums)
    trees = [[0] * (n + 1) for _ in range(6)]

    def depth(x):
        d = 0
        while x > 1:
            x = bin(x).count("1")
            d += 1
        return d

    def add(d, i, change):
        i += 1
        while i <= n:
            trees[d][i] += change
            i += i & -i

    def prefix(d, i):
        total = 0
        while i:
            total += trees[d][i]
            i &= i - 1
        return total

    current = [depth(x) for x in nums]
    for i, d in enumerate(current):
        add(d, i, 1)
    result = []
    for query in queries:
        if query[0] == 1:
            _, l, r, k = query
            result.append(prefix(k, r + 1) - prefix(k, l))
        else:
            _, i, value = query
            add(current[i], i, -1)
            current[i] = depth(value)
            add(current[i], i, 1)
    return result
