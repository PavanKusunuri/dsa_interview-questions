def equal_digit_frequency(s: str) -> int:
    found = set()
    for i in range(len(s)):
        count: dict[str, int] = {}
        most = 0
        for j in range(i, len(s)):
            c = s[j]
            count[c] = count.get(c, 0) + 1
            most = max(most, count[c])
            if most * len(count) == j - i + 1:
                found.add(s[i:j + 1])
    return len(found)
