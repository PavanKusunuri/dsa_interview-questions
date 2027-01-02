from collections import Counter

def count_pairs(deliciousness: list[int]) -> int:
    seen = Counter()
    total = 0
    for x in deliciousness:
        total += sum(seen[(1 << p) - x] for p in range(22))
        seen[x] += 1
    return total % (10**9 + 7)
