def find_the_string(lcp: list[list[int]]) -> str:
    n = len(lcp)
    word = [""] * n
    letter = 0
    for i in range(n):
        if word[i]:
            continue
        if letter == 26:
            return ""
        for j in range(i, n):
            if lcp[i][j]:
                word[j] = chr(ord("a") + letter)
        if not word[i]:
            return ""
        letter += 1
    for i in range(n - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            expected = 0
            if word[i] == word[j]:
                expected = 1 + (lcp[i + 1][j + 1] if i + 1 < n and j + 1 < n else 0)
            if lcp[i][j] != expected:
                return ""
    return "".join(word)
