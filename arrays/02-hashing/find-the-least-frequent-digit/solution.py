from collections import Counter

def get_least_frequent_digit(n: int) -> int:
    count = Counter(str(n))
    return int(min(count, key=lambda d: (count[d], d)))
