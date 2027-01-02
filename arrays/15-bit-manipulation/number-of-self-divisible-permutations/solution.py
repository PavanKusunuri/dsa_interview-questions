from math import gcd

def self_divisible_permutation_count(n):
    ways = [0] * (1 << n)
    ways[0] = 1
    for mask in range((1 << n) - 1):
        position = bin(mask).count("1") + 1
        for v in range(n):
            if not mask >> v & 1 and gcd(v + 1, position) == 1:
                ways[mask | 1 << v] += ways[mask]
    return ways[-1]
