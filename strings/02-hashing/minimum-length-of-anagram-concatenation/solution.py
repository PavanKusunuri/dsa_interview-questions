def min_anagram_length(s: str) -> int:
    n = len(s)
    for size in range(1, n):
        if n % size == 0 and len({"".join(sorted(s[i:i + size])) for i in range(0, n, size)}) == 1:
            return size
    return n
