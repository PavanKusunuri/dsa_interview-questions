from bisect import bisect_left

def number_of_alternating_groups(colors: list[int], queries: list[list[int]]) -> list[int]:
    n = len(colors)
    colors = colors[:]
    count, total = [0] * (n + 1), [0] * (n + 1)
    breaks = []

    def run(length, sign):
        i = length
        while i <= n:
            count[i] += sign
            total[i] += sign * length
            i += i & -i

    def gap(a, b):
        return (b - a - 1) % n + 1

    def refresh(p):
        broken = colors[p] == colors[(p + 1) % n]
        at = bisect_left(breaks, p)
        if broken == (at < len(breaks) and breaks[at] == p):
            return
        if not broken:
            breaks.pop(at)
        if not breaks:
            run(n, 1 if broken else -1)
        else:
            a, b = breaks[at - 1], breaks[at % len(breaks)]
            sign = 1 if broken else -1
            run(gap(a, b), -sign)
            run(gap(a, p), sign)
            run(gap(p, b), sign)
        if broken:
            breaks.insert(at, p)

    def query(size):
        if not breaks:
            return n
        number = length = 0
        for sign, i in ((1, n), (-1, size - 1)):
            while i:
                number += sign * count[i]
                length += sign * total[i]
                i &= i - 1
        return length - (size - 1) * number

    for p in range(n):
        refresh(p)
    result = []
    for q in queries:
        if q[0] == 1:
            result.append(query(q[1]))
        else:
            colors[q[1]] = q[2]
            refresh((q[1] - 1) % n)
            refresh(q[1])
    return result
