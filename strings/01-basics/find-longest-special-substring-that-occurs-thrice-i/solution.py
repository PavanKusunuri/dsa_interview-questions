from collections import Counter

def maximum_length_thrice_small(s: str) -> int:
    count = Counter()
    for i, c in enumerate(s):
        j = i
        while j < len(s) and s[j] == c:
            count[c, j - i + 1] += 1
            j += 1
    return max((length for (_, length), n in count.items() if n >= 3), default=-1)
