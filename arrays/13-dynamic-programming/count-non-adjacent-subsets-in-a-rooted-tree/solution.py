def count_valid_subsets(parent: list[int], nums: list[int], k: int) -> int:
    MOD = 10**9 + 7

    def combine(a, b):
        result = [0] * k
        for shift, ways in enumerate(a):
            if ways:
                rotated = b[-shift:] + b[:-shift] if shift else b
                result = [x + ways * y for x, y in zip(result, rotated)]
        return [x % MOD for x in result]

    skip = [[1] + [0] * (k - 1) for _ in nums]
    take = [[int(r == v % k) for r in range(k)] for v in nums]
    for v in range(len(nums) - 1, 0, -1):
        p = parent[v]
        take[p] = combine(take[p], skip[v])
        skip[p] = combine(skip[p], [a + b for a, b in zip(skip[v], take[v])])
    return (skip[0][0] + take[0][0] - 1) % MOD
