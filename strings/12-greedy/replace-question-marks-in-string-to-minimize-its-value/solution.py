from collections import Counter

def minimize_string_value(s: str) -> str:
    count = Counter(s)
    picks = []
    for _ in range(count["?"]):
        letter = min("abcdefghijklmnopqrstuvwxyz", key=lambda c: count[c])
        count[letter] += 1
        picks.append(letter)
    fill = iter(sorted(picks))
    return "".join(next(fill) if c == "?" else c for c in s)
