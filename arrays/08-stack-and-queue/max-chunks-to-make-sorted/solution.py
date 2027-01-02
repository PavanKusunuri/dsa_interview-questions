from itertools import accumulate

def max_chunks_to_sorted(arr: list[int]) -> int:
    return sum(i == top for i, top in enumerate(accumulate(arr, max)))
