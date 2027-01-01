def substring_xor_queries(s: str, queries: list[list[int]]) -> list[list[int]]:
    seen: dict[int, list[int]] = {}
    for i, c in enumerate(s):
        if c == "0":
            seen.setdefault(0, [i, i])
            continue
        value = 0
        for j in range(i, min(i + 30, len(s))):
            value = value * 2 + int(s[j])
            if value not in seen or j - i < seen[value][1] - seen[value][0]:
                seen[value] = [i, j]
    return [seen.get(a ^ b, [-1, -1]) for a, b in queries]
