from collections import Counter

def min_set_size(arr: list[int]) -> int:
    removed = 0
    for used, count in enumerate(sorted(Counter(arr).values(), reverse=True), 1):
        removed += count
        if removed * 2 >= len(arr):
            return used
