def can_make_pali_queries(s: str, queries: list[list[int]]) -> list[bool]:
    prefix = [0]
    for c in s:
        prefix.append(prefix[-1] ^ (1 << (ord(c) - ord("a"))))
    return [bin(prefix[r + 1] ^ prefix[l]).count("1") // 2 <= k for l, r, k in queries]
