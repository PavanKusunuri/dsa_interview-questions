def max_substring_length(s: str, k: int) -> bool:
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
        if i > end and end - start + 1 < len(s):
            intervals.append((end, start))
    count, edge = 0, -1
    for end, start in sorted(intervals):
        if start > edge:
            count, edge = count + 1, end
    return count >= k
