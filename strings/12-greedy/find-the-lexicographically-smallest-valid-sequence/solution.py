def valid_sequence(word1: str, word2: str) -> list[int]:
    n, m = len(word1), len(word2)
    fits = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        k = fits[i + 1]
        fits[i] = k + (k < m and word1[i] == word2[m - 1 - k])
    result, used = [], False
    for i, c in enumerate(word1):
        j = len(result)
        if j == m:
            break
        if c == word2[j]:
            result.append(i)
        elif not used and fits[i + 1] >= m - j - 1:
            result.append(i)
            used = True
    return result if len(result) == m else []
