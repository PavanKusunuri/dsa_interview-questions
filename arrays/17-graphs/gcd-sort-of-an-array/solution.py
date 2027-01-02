def gcd_sort(nums: list[int]) -> bool:
    parent = list(range(max(nums) + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x in set(nums):
        rest, p = x, 2
        while p * p <= rest:
            if rest % p == 0:
                parent[find(x)] = find(p)
                while rest % p == 0:
                    rest //= p
            p += 1
        if rest > 1:
            parent[find(x)] = find(rest)
    return all(find(a) == find(b) for a, b in zip(nums, sorted(nums)))
