from collections import Counter

def count_good_subsequences(s: str) -> int:
    mod = 10**9 + 7
    counts = list(Counter(s).values())
    most = max(counts)
    fact = [1] * (most + 1)
    for i in range(1, most + 1):
        fact[i] = fact[i - 1] * i % mod
    inverse = [pow(f, mod - 2, mod) for f in fact]
    total = 0
    for f in range(1, most + 1):
        ways = 1
        for c in counts:
            if c >= f:
                ways = ways * (1 + fact[c] * inverse[f] * inverse[c - f]) % mod
        total += ways - 1
    return total % mod
