from collections import Counter

def find_even_numbers(digits: list[int]) -> list[int]:
    have = Counter(digits)
    return [x for x in range(100, 1000, 2) if not Counter(map(int, str(x))) - have]
