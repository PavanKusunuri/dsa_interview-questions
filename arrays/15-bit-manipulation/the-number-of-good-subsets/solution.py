from collections import Counter

def number_of_good_subsets(nums: list[int]) -> int:
    MOD = 10**9 + 7
    primes = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29)
    count = Counter(nums)
    ways = [1] + [0] * 1023
    for x in range(2, 31):
        if not count[x] or any(x % (p * p) == 0 for p in primes):
            continue
        mask = sum(1 << i for i, p in enumerate(primes) if x % p == 0)
        for used in range(1023, -1, -1):
            if not used & mask:
                ways[used | mask] = (ways[used | mask] + ways[used] * count[x]) % MOD
    return sum(ways[1:]) * pow(2, count[1], MOD) % MOD
