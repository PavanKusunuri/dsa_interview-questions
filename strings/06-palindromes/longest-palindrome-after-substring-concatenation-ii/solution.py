def longest_palindrome_concat(s: str, t: str) -> int:
    def starting(w: str) -> list[int]:
        best = [0] * (len(w) + 1)
        for centre in range(2 * len(w) - 1):
            i, j = centre // 2, (centre + 1) // 2
            while i >= 0 and j < len(w) and w[i] == w[j]:
                best[i] = max(best[i], j - i + 1)
                i, j = i - 1, j + 1
        return best

    r = t[::-1]
    a, b = starting(s), starting(r)
    answer = max(max(a), max(b))
    previous = [0] * (len(r) + 1)
    for i, c in enumerate(s):
        current = [0] * (len(r) + 1)
        for j, d in enumerate(r):
            if c == d:
                current[j + 1] = previous[j] + 1
                answer = max(answer, 2 * current[j + 1] + max(a[i + 1], b[j + 1]))
        previous = current
    return answer
