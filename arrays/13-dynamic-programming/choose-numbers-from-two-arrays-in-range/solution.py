from collections import Counter

def count_subranges(nums1, nums2):
    MOD = 10**9 + 7
    ways = Counter()
    total = 0
    for a, b in zip(nums1, nums2):
        grown = Counter({a: 1})
        grown[-b] += 1
        for difference, count in ways.items():
            grown[difference + a] = (grown[difference + a] + count) % MOD
            grown[difference - b] = (grown[difference - b] + count) % MOD
        ways = grown
        total += ways[0]
    return total % MOD
