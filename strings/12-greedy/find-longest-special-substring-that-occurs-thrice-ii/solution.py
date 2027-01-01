from itertools import groupby

def maximum_length_thrice(s: str) -> int:
    runs: dict[str, list[int]] = {}
    for c, group in groupby(s):
        top = runs.setdefault(c, [0, 0, 0])
        top.append(sum(1 for _ in group))
        top.sort(reverse=True)
        top.pop()
    best = max(max(a - 2, min(a - 1, b), c) for a, b, c in runs.values())
    return best if best > 0 else -1
