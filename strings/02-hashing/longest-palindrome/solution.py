from collections import Counter

def longest_palindrome_length(s: str) -> int:
    pairs = sum(n // 2 * 2 for n in Counter(s).values())
    return pairs + (pairs < len(s))
