def full_justify(words: list[str], max_width: int) -> list[str]:
    lines, i = [], 0
    while i < len(words):
        j, length = i + 1, len(words[i])
        while j < len(words) and length + 1 + len(words[j]) <= max_width:
            length += 1 + len(words[j])
            j += 1
        line, gaps = words[i:j], j - i - 1
        if j == len(words) or gaps == 0:
            lines.append(" ".join(line).ljust(max_width))
        else:
            spaces = max_width - sum(map(len, line))
            base, extra = divmod(spaces, gaps)
            text = "".join(w + " " * (base + (k < extra)) for k, w in enumerate(line[:-1]))
            lines.append(text + line[-1])
        i = j
    return lines
