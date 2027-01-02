from math import isqrt

def total_beauty(nums: list[int]) -> int:
    MOD = 10**9 + 7
    top = max(nums)
    divisors = {}
    lists = [[] for _ in range(top + 1)]
    for x in nums:
        if x not in divisors:
            low = [d for d in range(1, isqrt(x) + 1) if x % d == 0]
            divisors[x] = low + [x // d for d in low if d * d != x]
        for d in divisors[x]:
            lists[d].append(x)
    exact = [0] * (top + 1)
    answer = 0
    for g in range(top, 0, -1):
        values = lists[g]
        if not values:
            continue
        rank = {v: i for i, v in enumerate(sorted(set(values)), 1)}
        tree = [0] * (len(rank) + 1)
        count = 0
        for v in values:
            ways, i = 1, rank[v] - 1
            while i:
                ways += tree[i]
                i &= i - 1
            ways %= MOD
            count += ways
            i = rank[v]
            while i < len(tree):
                tree[i] = (tree[i] + ways) % MOD
                i += i & -i
        exact[g] = (count - sum(exact[2 * g::g])) % MOD
        answer = (answer + g * exact[g]) % MOD
    return answer
