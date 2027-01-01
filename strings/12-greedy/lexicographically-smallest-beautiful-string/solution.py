def smallest_beautiful_string(s: str, k: int) -> str:
    word = [ord(c) - ord("a") for c in s]
    n = len(word)
    for i in range(n - 1, -1, -1):
        for letter in range(word[i] + 1, k):
            if letter in word[max(0, i - 2):i]:
                continue
            word[i] = letter
            for j in range(i + 1, n):
                word[j] = next(x for x in range(3) if x not in word[max(0, j - 2):j])
            return "".join(chr(ord("a") + x) for x in word)
    return ""
