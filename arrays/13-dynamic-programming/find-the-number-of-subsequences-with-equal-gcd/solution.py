from math import gcd

def subsequence_pair_count(nums: list[int]) -> int:
    MOD = 10**9 + 7
    ways = {(0, 0): 1}
    for x in nums:
        grown = dict(ways)
        for (a, b), w in ways.items():
            for key in ((gcd(a, x), b), (a, gcd(b, x))):
                grown[key] = (grown.get(key, 0) + w) % MOD
        ways = grown
    return sum(w for (a, b), w in ways.items() if a and a == b) % MOD
