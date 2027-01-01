from collections import Counter

def max_number_of_balloons(text: str) -> int:
    have = Counter(text)
    return min(have[c] // n for c, n in Counter("balloon").items())
