from collections import Counter

def max_freq(s: str, max_letters: int, min_size: int, max_size: int) -> int:
    count = Counter(s[i:i + min_size] for i in range(len(s) - min_size + 1))
    return max((n for part, n in count.items() if len(set(part)) <= max_letters), default=0)
