def can_make_subsequence(str1: str, str2: str) -> bool:
    j = 0
    for c in str1:
        if j < len(str2) and (ord(str2[j]) - ord(c)) % 26 <= 1:
            j += 1
    return j == len(str2)
