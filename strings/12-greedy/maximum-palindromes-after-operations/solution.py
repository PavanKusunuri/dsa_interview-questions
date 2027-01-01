from collections import Counter

def max_palindromes_after_operations(words: list[str]) -> int:
    pairs = sum(v // 2 for v in Counter("".join(words)).values())
    count = 0
    for length in sorted(map(len, words)):
        pairs -= length // 2
        if pairs < 0:
            break
        count += 1
    return count
