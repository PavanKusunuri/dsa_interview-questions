def max_substring_length(s: str) -> int:
    first, last = {}, {}
    for i, c in enumerate(s):
        first.setdefault(c, i)
        last[c] = i
    best = -1
    for start in first.values():
        end = start
        for j in range(start, len(s)):
            if first[s[j]] < start:
                break
            end = max(end, last[s[j]])
            if j == end and j - start + 1 < len(s):
                best = max(best, j - start + 1)
    return best
