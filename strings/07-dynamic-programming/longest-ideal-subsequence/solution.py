def longest_ideal_string(s: str, k: int) -> int:
    best = [0] * 26
    for c in s:
        i = ord(c) - ord("a")
        best[i] = 1 + max(best[max(0, i - k):i + k + 1])
    return max(best)
