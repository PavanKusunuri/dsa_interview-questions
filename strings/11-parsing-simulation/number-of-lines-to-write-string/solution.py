def number_of_lines(widths: list[int], s: str) -> list[int]:
    lines, used = 1, 0
    for c in s:
        width = widths[ord(c) - ord("a")]
        if used + width > 100:
            lines, used = lines + 1, 0
        used += width
    return [lines, used]
