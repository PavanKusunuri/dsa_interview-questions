def beautiful_indices(s: str, a: str, b: str, k: int) -> list[int]:
    def find(word: str) -> list[int]:
        fail, j = [0] * len(word), 0
        for i in range(1, len(word)):
            while j and word[i] != word[j]:
                j = fail[j - 1]
            j += word[i] == word[j]
            fail[i] = j
        found, j = [], 0
        for i, c in enumerate(s):
            while j and c != word[j]:
                j = fail[j - 1]
            j += c == word[j]
            if j == len(word):
                found.append(i - j + 1)
                j = fail[j - 1]
        return found

    others, p, result = find(b), 0, []
    for i in find(a):
        while p < len(others) and others[p] < i - k:
            p += 1
        if p < len(others) and others[p] <= i + k:
            result.append(i)
    return result
