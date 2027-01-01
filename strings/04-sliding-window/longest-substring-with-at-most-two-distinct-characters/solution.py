def length_of_longest_substring_two_distinct(s: str) -> int:
    last: dict[str, int] = {}
    left = best = 0
    for right, c in enumerate(s):
        last[c] = right
        if len(last) > 2:
            oldest = min(last, key=last.get)
            left = last.pop(oldest) + 1
        best = max(best, right - left + 1)
    return best
