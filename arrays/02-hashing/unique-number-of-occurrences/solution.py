from collections import Counter

def unique_occurrences(arr: list[int]) -> bool:
    counts = Counter(arr).values()
    return len(counts) == len(set(counts))
