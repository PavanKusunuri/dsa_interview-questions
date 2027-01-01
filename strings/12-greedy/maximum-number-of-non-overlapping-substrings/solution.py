def max_num_of_substrings(s: str) -> list[str]:
    first, last = {}, {}
    for i, c in enumerate(s):
        first.setdefault(c, i)
        last[c] = i
    intervals = []
    for c, start in first.items():
        end, i = last[c], start
        while i <= end and first[s[i]] >= start:
            end = max(end, last[s[i]])
            i += 1
        if i > end:
            intervals.append((end, start))
    result, edge = [], -1
    for end, start in sorted(intervals):
        if start > edge:
            result.append(s[start:end + 1])
            edge = end
    return result
