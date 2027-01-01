def longest_dup_substring(s: str) -> str:
    base, mod = 131, (1 << 61) - 1

    def find(length: int) -> int:
        high = pow(base, length - 1, mod)
        window, seen = 0, {}
        for c in s[:length]:
            window = (window * base + ord(c)) % mod
        for start in range(len(s) - length + 1):
            for other in seen.setdefault(window, []):
                if s[other:other + length] == s[start:start + length]:
                    return start
            seen[window].append(start)
            if start + length < len(s):
                window = ((window - ord(s[start]) * high) * base + ord(s[start + length])) % mod
        return -1

    low, high, best = 1, len(s) - 1, ""
    while low <= high:
        mid = (low + high) // 2
        start = find(mid)
        if start >= 0:
            best, low = s[start:start + mid], mid + 1
        else:
            high = mid - 1
    return best
