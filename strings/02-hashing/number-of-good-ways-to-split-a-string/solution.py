def num_splits(s: str) -> int:
    seen, prefix = set(), []
    for c in s:
        seen.add(c)
        prefix.append(len(seen))
    seen, ways = set(), 0
    for i in range(len(s) - 1, 0, -1):
        seen.add(s[i])
        ways += len(seen) == prefix[i - 1]
    return ways
