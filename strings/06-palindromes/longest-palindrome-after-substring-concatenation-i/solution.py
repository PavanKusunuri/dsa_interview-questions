def longest_palindrome_concat_small(s: str, t: str) -> int:
    def parts(w: str) -> set:
        return {w[i:j] for i in range(len(w) + 1) for j in range(i, len(w) + 1)}

    best = 0
    for a in parts(s):
        for b in parts(t):
            joined = a + b
            if len(joined) > best and joined == joined[::-1]:
                best = len(joined)
    return best
