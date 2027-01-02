def answer_string_large(word: str, num_friends: int) -> str:
    if num_friends == 1:
        return word
    n = len(word)
    i, j, k = 0, 1, 0
    while j + k < n:
        a, b = word[i + k], word[j + k]
        if a == b:
            k += 1
        elif a < b:
            i = max(j, i + k + 1)
            j, k = i + 1, 0
        else:
            j, k = j + k + 1, 0
    return word[i:i + n - num_friends + 1]
