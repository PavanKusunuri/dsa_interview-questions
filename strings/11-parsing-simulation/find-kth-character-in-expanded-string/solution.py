def kth_character(s: str, k: int) -> str:
    for word in s.split(" "):
        size = len(word) * (len(word) + 1) // 2
        if k < size:
            for j, c in enumerate(word, 1):
                if k < j:
                    return c
                k -= j
        if k == size:
            return " "
        k -= size + 1
    return ""
