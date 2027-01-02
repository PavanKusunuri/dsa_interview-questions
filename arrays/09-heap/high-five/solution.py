from collections import defaultdict
from heapq import nlargest

def high_five(items):
    scores = defaultdict(list)
    for student, score in items:
        scores[student].append(score)
    return [[student, sum(nlargest(5, values)) // 5] for student, values in sorted(scores.items())]
