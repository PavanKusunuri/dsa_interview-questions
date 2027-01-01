from collections import Counter
from itertools import groupby

def max_rep_opt1(text: str) -> int:
    total = Counter(text)
    runs = [(c, len(list(g))) for c, g in groupby(text)]
    best = max(min(n + 1, total[c]) for c, n in runs)
    for (a, x), (_, middle), (b, y) in zip(runs, runs[1:], runs[2:]):
        if a == b and middle == 1:
            best = max(best, min(x + y + 1, total[a]))
    return best
