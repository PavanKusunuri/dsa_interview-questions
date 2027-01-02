def same_end_substring_count(s: str, queries: list[list[int]]) -> list[int]:
    prefix = [[0] * 26]
    for c in s:
        row = prefix[-1][:]
        row[ord(c) - 97] += 1
        prefix.append(row)
    return [sum((b - a) * (b - a + 1) // 2 for a, b in zip(prefix[l], prefix[r + 1])) for l, r in queries]
