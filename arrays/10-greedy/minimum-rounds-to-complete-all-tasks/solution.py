from collections import Counter

def minimum_rounds(tasks: list[int]) -> int:
    counts = Counter(tasks).values()
    if 1 in counts:
        return -1
    return sum((c + 2) // 3 for c in counts)
