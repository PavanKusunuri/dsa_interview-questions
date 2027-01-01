def compressed_string(word: str) -> str:
    result, i = [], 0
    while i < len(word):
        j = i
        while j < len(word) and word[j] == word[i] and j - i < 9:
            j += 1
        result.append(f"{j - i}{word[i]}")
        i = j
    return "".join(result)
