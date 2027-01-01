def palindrome_pairs(words: list[str]) -> list[list[int]]:
    index = {w: i for i, w in enumerate(words)}
    result = []
    for i, word in enumerate(words):
        for cut in range(len(word) + 1):
            prefix, suffix = word[:cut], word[cut:]
            if prefix == prefix[::-1]:
                j = index.get(suffix[::-1])
                if j is not None and j != i:
                    result.append([j, i])
            if suffix and suffix == suffix[::-1]:
                j = index.get(prefix[::-1])
                if j is not None and j != i:
                    result.append([i, j])
    return result
