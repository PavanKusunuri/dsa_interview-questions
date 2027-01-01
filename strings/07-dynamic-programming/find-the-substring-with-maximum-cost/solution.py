def maximum_cost_substring(s: str, chars: str, vals: list[int]) -> int:
    value = dict(zip(chars, vals))
    best = current = 0
    for c in s:
        current = max(0, current + value.get(c, ord(c) - ord("a") + 1))
        best = max(best, current)
    return best
