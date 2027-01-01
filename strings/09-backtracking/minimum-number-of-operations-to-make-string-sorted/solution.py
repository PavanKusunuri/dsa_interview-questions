from collections import Counter

def make_string_sorted(s: str) -> int:
    mod, n = 10**9 + 7, len(s)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inverse = [pow(f, mod - 2, mod) for f in fact]
    count, rank = Counter(s), 0
    for i, c in enumerate(s):
        smaller = sum(v for k, v in count.items() if k < c)
        ways = fact[n - i - 1] * smaller % mod
        for v in count.values():
            ways = ways * inverse[v] % mod
        rank = (rank + ways) % mod
        count[c] -= 1
    return rank
