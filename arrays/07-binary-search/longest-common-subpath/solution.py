from random import randrange

def longest_common_subpath(n: int, paths: list[list[int]]) -> int:
    MOD = (1 << 61) - 1
    base = randrange(n + 1, MOD - 1)

    def shared(k):
        top = pow(base, k, MOD)
        common = None
        for path in paths:
            found, h = set(), 0
            for i, city in enumerate(path):
                h = (h * base + city + 1) % MOD
                if i >= k:
                    h = (h - (path[i - k] + 1) * top) % MOD
                if i >= k - 1 and (common is None or h in common):
                    found.add(h)
            common = found
            if not common:
                return False
        return True

    low, high = 0, min(map(len, paths))
    while low < high:
        mid = (low + high + 1) // 2
        if shared(mid):
            low = mid
        else:
            high = mid - 1
    return low
