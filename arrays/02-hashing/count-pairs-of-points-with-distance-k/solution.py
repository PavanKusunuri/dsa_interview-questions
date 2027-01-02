from collections import Counter

def count_pairs(coordinates: list[list[int]], k: int) -> int:
    seen = Counter()
    total = 0
    for x, y in coordinates:
        total += sum(seen[x ^ a, y ^ (k - a)] for a in range(k + 1))
        seen[x, y] += 1
    return total
