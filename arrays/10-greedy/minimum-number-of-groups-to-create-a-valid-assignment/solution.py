from collections import Counter

def min_groups_for_valid_assignment(balls: list[int]) -> int:
    counts = Counter(balls).values()
    for size in range(min(counts), 0, -1):
        if all(c % size <= c // size for c in counts):
            return sum((c + size) // (size + 1) for c in counts)
