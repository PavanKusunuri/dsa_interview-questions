def find_all_concatenated_words_in_a_dict(words: list[str]) -> list[str]:
    dictionary = set(words)

    def is_concatenated(word: str) -> bool:
        n = len(word)
        ok = [True] + [False] * n
        for i in range(1, n + 1):
            ok[i] = any(ok[j] and word[j:i] in dictionary
                        for j in range(0 if i < n else 1, i))
        return n > 0 and ok[n]

    return [w for w in words if is_concatenated(w)]
