def kth_palindrome(queries: list[int], int_length: int) -> list[int]:
    first = 10 ** ((int_length - 1) // 2)
    result = []
    for q in queries:
        root = first + q - 1
        if root >= first * 10:
            result.append(-1)
            continue
        s = str(root)
        result.append(int(s + s[::-1][int_length % 2:]))
    return result
