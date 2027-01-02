def minimum_groups(words: list[str]) -> int:
    def smallest_rotation(s: str) -> str:
        n = len(s)
        i, j, k = 0, 1, 0
        while i < n and j < n and k < n:
            a, b = s[(i + k) % n], s[(j + k) % n]
            if a == b:
                k += 1
                continue
            if a > b:
                i += k + 1
            else:
                j += k + 1
            if i == j:
                j += 1
            k = 0
        start = min(i, j)
        return s[start:] + s[:start]

    return len({(smallest_rotation(w[::2]), smallest_rotation(w[1::2])) for w in words})
