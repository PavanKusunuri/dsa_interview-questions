from bisect import bisect_left, bisect_right

def shortest_matching_substring(s: str, p: str) -> int:
    first, middle, last = p.split("*")

    def find(part: str) -> list[int]:
        if not part:
            return list(range(len(s) + 1))
        found, i = [], s.find(part)
        while i >= 0:
            found.append(i)
            i = s.find(part, i + 1)
        return found

    a, b, c = find(first), find(middle), find(last)
    best = -1
    for start in b:
        i = bisect_right(a, start - len(first)) - 1
        j = bisect_left(c, start + len(middle))
        if i >= 0 and j < len(c):
            length = c[j] + len(last) - a[i]
            if best < 0 or length < best:
                best = length
    return best
