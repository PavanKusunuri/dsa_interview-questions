def remove_anagrams(words: list[str]) -> list[str]:
    result = [words[0]]
    for a, b in zip(words, words[1:]):
        if sorted(a) != sorted(b):
            result.append(b)
    return result
