from collections import Counter

def longest_palindrome_words(words: list[str]) -> int:
    waiting, length = Counter(), 0
    for word in words:
        if waiting[word[::-1]]:
            waiting[word[::-1]] -= 1
            length += 4
        else:
            waiting[word] += 1
    middle = any(n and w[0] == w[1] for w, n in waiting.items())
    return length + 2 * middle
