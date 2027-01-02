from collections import Counter

def min_arrivals_to_discard(arrivals: list[int], w: int, m: int) -> int:
    kept = [False] * len(arrivals)
    count = Counter()
    discarded = 0
    for i, x in enumerate(arrivals):
        if i >= w and kept[i - w]:
            count[arrivals[i - w]] -= 1
        if count[x] < m:
            count[x] += 1
            kept[i] = True
        else:
            discarded += 1
    return discarded
