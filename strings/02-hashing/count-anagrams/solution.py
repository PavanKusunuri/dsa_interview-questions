from collections import Counter

def count_anagrams(s: str) -> int:
    mod = 10**9 + 7
    top = bottom = 1
    for word in s.split():
        seen = Counter()
        for i, c in enumerate(word, 1):
            seen[c] += 1
            top = top * i % mod
            bottom = bottom * seen[c] % mod
    return top * pow(bottom, mod - 2, mod) % mod
