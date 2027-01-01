def count_distinct_substrings(s: str) -> int:
    root: dict = {}
    count = 0
    for i in range(len(s)):
        node = root
        for c in s[i:]:
            if c not in node:
                node[c] = {}
                count += 1
            node = node[c]
    return count
