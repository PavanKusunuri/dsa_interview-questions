def can_traverse_all_pairs(nums: list[int]) -> bool:
    if len(nums) == 1:
        return True
    if 1 in nums:
        return False
    parent = {}

    def find(x):
        while parent.setdefault(x, x) != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x in set(nums):
        rest, p = x, 2
        while p * p <= rest:
            if rest % p == 0:
                parent[find(p)] = find(x)
                while rest % p == 0:
                    rest //= p
            p += 1
        if rest > 1:
            parent[find(rest)] = find(x)
    return len({find(x) for x in nums}) == 1
