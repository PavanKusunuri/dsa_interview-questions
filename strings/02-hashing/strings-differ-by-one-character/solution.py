def differ_by_one(words: list[str]) -> bool:
    seen = set()
    for word in words:
        for i in range(len(word)):
            key = (i, word[:i] + word[i + 1:])
            if key in seen:
                return True
            seen.add(key)
    return False
