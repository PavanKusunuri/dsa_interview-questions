def check_palindrome_formation(a: str, b: str) -> bool:
    def check(x: str, y: str) -> bool:
        i, j = 0, len(x) - 1
        while i < j and x[i] == y[j]:
            i, j = i + 1, j - 1
        return any(m == m[::-1] for m in (x[i:j + 1], y[i:j + 1]))

    return check(a, b) or check(b, a)
