def equal_count_substrings(s: str, count: int) -> int:
    total = 0
    for distinct in range(1, 27):
        size = distinct * count
        if size > len(s):
            break
        freq: dict[str, int] = {}
        exact = 0
        for i, c in enumerate(s):
            exact -= freq.get(c, 0) == count
            freq[c] = freq.get(c, 0) + 1
            exact += freq[c] == count
            if i >= size:
                d = s[i - size]
                exact -= freq[d] == count
                freq[d] -= 1
                exact += freq[d] == count
            total += exact == distinct
    return total
