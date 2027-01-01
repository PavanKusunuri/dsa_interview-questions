from collections import Counter

def max_freq_sum(s: str) -> int:
    count = Counter(s)
    return (max((v for c, v in count.items() if c in "aeiou"), default=0)
            + max((v for c, v in count.items() if c not in "aeiou"), default=0))
