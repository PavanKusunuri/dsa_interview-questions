from collections import Counter

def min_deletions(s: str) -> int:
    used, deleted = set(), 0
    for count in Counter(s).values():
        while count and count in used:
            count -= 1
            deleted += 1
        used.add(count)
    return deleted
