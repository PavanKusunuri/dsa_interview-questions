from collections import Counter

def majority_frequency_group(s: str) -> str:
    groups: dict[int, list[str]] = {}
    for c, v in Counter(s).items():
        groups.setdefault(v, []).append(c)
    best = max(groups, key=lambda v: (len(groups[v]), v))
    return "".join(sorted(groups[best]))
