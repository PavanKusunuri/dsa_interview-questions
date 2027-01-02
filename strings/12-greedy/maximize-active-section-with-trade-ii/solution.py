import re
from bisect import bisect_left, bisect_right

def max_active_sections_after_trade(s: str, queries: list[list[int]]) -> list[int]:
    blocks = [m.span() for m in re.finditer(r"0+", s)]
    starts = [a for a, _ in blocks]
    ends = [b - 1 for _, b in blocks]
    size = [b - a for a, b in blocks]
    table = [[x + y for x, y in zip(size, size[1:])]]
    width = 1
    while 2 * width <= len(table[0]):
        row = table[-1]
        table.append([max(row[i], row[i + width]) for i in range(len(row) - width)])
        width *= 2

    def best_pair(i: int, j: int) -> int:
        level = (j - i + 1).bit_length() - 1
        return max(table[level][i], table[level][j - (1 << level) + 1])

    ones = s.count("1")
    result = []
    for l, r in queries:
        a, b = bisect_left(ends, l), bisect_right(starts, r) - 1
        gain = 0
        if b > a:
            first = ends[a] - max(starts[a], l) + 1
            final = min(ends[b], r) - starts[b] + 1
            if b == a + 1:
                gain = first + final
            else:
                gain = max(first + size[a + 1], size[b - 1] + final)
                if b - a >= 3:
                    gain = max(gain, best_pair(a + 1, b - 2))
        result.append(ones + gain)
    return result
