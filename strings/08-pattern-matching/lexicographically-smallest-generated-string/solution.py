def generate_string(str1: str, str2: str) -> str:
    n, m = len(str1), len(str2)
    word = [""] * (n + m - 1)
    for i, flag in enumerate(str1):
        if flag == "T":
            for j, c in enumerate(str2):
                if word[i + j] not in ("", c):
                    return ""
                word[i + j] = c
    free = [not c for c in word]
    word = [c or "a" for c in word]
    for i, flag in enumerate(str1):
        if flag == "T" or "".join(word[i:i + m]) != str2:
            continue
        for j in range(i + m - 1, i - 1, -1):
            if free[j]:
                word[j] = "b"
                break
        else:
            return ""
    return "".join(word)
