def word_pattern_match(pattern: str, s: str) -> bool:
    mapping: dict[str, str] = {}
    used: set[str] = set()

    def backtrack(p: int, i: int) -> bool:
        if p == len(pattern):
            return i == len(s)
        letter = pattern[p]
        if letter in mapping:
            word = mapping[letter]
            return s.startswith(word, i) and backtrack(p + 1, i + len(word))
        for end in range(i + 1, len(s) + 1):
            word = s[i:end]
            if word in used:
                continue
            mapping[letter] = word
            used.add(word)
            if backtrack(p + 1, end):
                return True
            del mapping[letter]
            used.remove(word)
        return False

    return backtrack(0, 0)
