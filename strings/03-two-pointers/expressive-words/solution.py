from itertools import groupby

def expressive_words(s: str, words: list[str]) -> int:
    def runs(text: str) -> list[tuple[str, int]]:
        return [(c, len(list(g))) for c, g in groupby(text)]

    target = runs(s)

    def stretchy(word: str) -> bool:
        source = runs(word)
        return len(source) == len(target) and all(
            c == d and (n == m or (m >= 3 and m > n))
            for (c, n), (d, m) in zip(source, target))

    return sum(stretchy(w) for w in words)
