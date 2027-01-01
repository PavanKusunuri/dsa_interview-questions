from collections import Counter

def least_interval(tasks: list[str], n: int) -> int:
    counts = Counter(tasks).values()
    most = max(counts)
    ties = sum(c == most for c in counts)
    return max(len(tasks), (most - 1) * (n + 1) + ties)
