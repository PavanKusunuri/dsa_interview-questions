from collections import Counter

def matches(a: str, b: str) -> int:
    return sum(x == y for x, y in zip(a, b))

def find_secret_word(words: list[str], master) -> str:
    # LeetCode passes a Master with guess(); a plain function works too
    guess = getattr(master, "guess", master)
    candidates = list(words)
    while candidates:
        def worst(word: str) -> int:
            groups = Counter(matches(word, other) for other in candidates if other != word)
            return max(groups.values(), default=0)

        word = min(candidates, key=worst)
        score = guess(word)
        if score == len(word):
            return word
        candidates = [w for w in candidates if w != word and matches(word, w) == score]
    return ""

def guess_the_word(words: list[str], secret: str) -> str:
    return find_secret_word(words, lambda word: matches(word, secret))
