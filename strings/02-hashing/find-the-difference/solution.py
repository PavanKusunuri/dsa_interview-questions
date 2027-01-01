def find_the_difference(s: str, t: str) -> str:
    code = 0
    for c in s + t:
        code ^= ord(c)
    return chr(code)
