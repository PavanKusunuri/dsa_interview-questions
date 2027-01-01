from collections import defaultdict

def odd_string(words: list[str]) -> str:
    groups = defaultdict(list)
    for w in words:
        groups[tuple(ord(b) - ord(a) for a, b in zip(w, w[1:]))].append(w)
    return next(g[0] for g in groups.values() if len(g) == 1)
