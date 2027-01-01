def maximum_subsequence_count(text: str, pattern: str) -> int:
    first, second = pattern
    seen_first = seen_second = total = 0
    for c in text:
        if c == second:
            total += seen_first
            seen_second += 1
        if c == first:
            seen_first += 1
    return total + max(seen_first, seen_second)
