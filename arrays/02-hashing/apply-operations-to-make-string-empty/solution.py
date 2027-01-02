from collections import Counter

def last_non_empty_string(s: str) -> str:
    count = Counter(s)
    top = max(count.values())
    last = {c: i for i, c in enumerate(s)}
    return "".join(s[i] for i in sorted(last[c] for c in count if count[c] == top))
