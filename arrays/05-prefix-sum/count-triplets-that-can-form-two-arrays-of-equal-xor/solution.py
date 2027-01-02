from collections import Counter

def count_triplets(arr: list[int]) -> int:
    count, positions = Counter([0]), Counter()
    prefix = total = 0
    for i, x in enumerate(arr, 1):
        prefix ^= x
        total += count[prefix] * (i - 1) - positions[prefix]
        count[prefix] += 1
        positions[prefix] += i
    return total
