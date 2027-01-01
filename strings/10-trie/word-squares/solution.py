from collections import defaultdict

def word_squares(words: list[str]) -> list[list[str]]:
    size = len(words[0])
    prefixes = defaultdict(list)
    for word in words:
        for i in range(size):
            prefixes[word[:i]].append(word)

    result, square = [], []

    def backtrack() -> None:
        row = len(square)
        if row == size:
            result.append(square[:])
            return
        for word in prefixes.get("".join(w[row] for w in square), []):
            square.append(word)
            backtrack()
            square.pop()

    backtrack()
    return result
