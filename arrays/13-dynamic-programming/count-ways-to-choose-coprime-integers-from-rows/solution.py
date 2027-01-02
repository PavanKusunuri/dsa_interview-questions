from collections import Counter, defaultdict
from math import gcd

def count_coprime(mat: list[list[int]]) -> int:
    MOD = 10**9 + 7
    ways = {0: 1}
    for row in mat:
        options = Counter(row).items()
        grown = defaultdict(int)
        for g, count in ways.items():
            for value, times in options:
                grown[gcd(g, value)] += count * times
        ways = {g: c % MOD for g, c in grown.items()}
    return ways.get(1, 0)
