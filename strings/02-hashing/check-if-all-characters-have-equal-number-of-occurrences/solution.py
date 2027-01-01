from collections import Counter

def are_occurrences_equal(s: str) -> bool:
    return len(set(Counter(s).values())) == 1
