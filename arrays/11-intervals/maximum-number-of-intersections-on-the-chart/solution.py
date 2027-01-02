from collections import Counter
from itertools import pairwise

def max_intersection_count(y):
    events = Counter()
    last = len(y) - 2
    for i, (a, b) in enumerate(pairwise(y)):
        start = 2 * a
        end = 2 * b if i == last else 2 * b + (-1 if b > a else 1)
        events[min(start, end)] += 1
        events[max(start, end) + 1] -= 1
    best = current = 0
    for height in sorted(events):
        current += events[height]
        best = max(best, current)
    return best
