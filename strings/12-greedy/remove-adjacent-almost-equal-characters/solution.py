def remove_almost_equal_characters(word: str) -> int:
    changes, i = 0, 1
    while i < len(word):
        if abs(ord(word[i]) - ord(word[i - 1])) <= 1:
            changes, i = changes + 1, i + 2
        else:
            i += 1
    return changes
