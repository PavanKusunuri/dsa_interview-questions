from itertools import combinations

def sum_of_powers(nums: list[int], k: int) -> int:
    MOD = 10**9 + 7
    a = sorted(nums)
    n = len(a)

    def count(d):
        ways = [1] * n
        for _ in range(k - 1):
            grown, running, p = [], 0, 0
            for i in range(n):
                while p < i and a[i] - a[p] >= d:
                    running += ways[p]
                    p += 1
                grown.append(running % MOD)
            ways = grown
        return sum(ways) % MOD

    total = previous = 0
    limit = (a[-1] - a[0]) // (k - 1)
    for d in sorted({y - x for x, y in combinations(a, 2)}):
        if d > limit:
            break
        total += count(d) * (d - previous)
        previous = d
    return total % MOD
