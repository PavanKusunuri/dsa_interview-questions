from collections import Counter

def original_digits(s: str) -> str:
    count = Counter(s)
    result = {}
    order = [("z", "zero", 0), ("w", "two", 2), ("u", "four", 4), ("x", "six", 6), ("g", "eight", 8),
             ("h", "three", 3), ("f", "five", 5), ("s", "seven", 7), ("o", "one", 1), ("i", "nine", 9)]
    for marker, word, digit in order:
        times = count[marker]
        result[digit] = times
        for c in word:
            count[c] -= times
    return "".join(str(d) * result[d] for d in range(10))
