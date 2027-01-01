def shifting_letters(s: str, shifts: list[int]) -> str:
    result, total = list(s), 0
    for i in range(len(s) - 1, -1, -1):
        total = (total + shifts[i]) % 26
        result[i] = chr((ord(s[i]) - ord("a") + total) % 26 + ord("a"))
    return "".join(result)
