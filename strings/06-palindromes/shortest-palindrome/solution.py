def shortest_palindrome(s: str) -> str:
    text = s + "#" + s[::-1]
    fail = [0] * len(text)
    for i in range(1, len(text)):
        k = fail[i - 1]
        while k and text[i] != text[k]:
            k = fail[k - 1]
        fail[i] = k + (text[i] == text[k])
    return s[fail[-1]:][::-1] + s
