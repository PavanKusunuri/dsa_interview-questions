from collections import Counter

def find_least_num_of_unique_ints(arr: list[int], k: int) -> int:
    counts = sorted(Counter(arr).values())
    for i, c in enumerate(counts):
        if k < c:
            return len(counts) - i
        k -= c
    return 0
