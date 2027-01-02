def min_abbreviation(target: str, dictionary: list[str]) -> str:
    m = len(target)
    differences = {sum(1 << i for i in range(m) if word[i] != target[i])
                   for word in dictionary if len(word) == m}

    def build(mask: int) -> list[str]:
        parts, skipped = [], 0
        for i, c in enumerate(target):
            if mask >> i & 1:
                if skipped:
                    parts.append(str(skipped))
                parts.append(c)
                skipped = 0
            else:
                skipped += 1
        if skipped:
            parts.append(str(skipped))
        return parts

    best = None
    for mask in range(1 << m):
        if all(mask & d for d in differences):
            parts = build(mask)
            if best is None or len(parts) < len(best):
                best = parts
    return "".join(best)
