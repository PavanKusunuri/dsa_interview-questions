def largest_variance(s: str) -> int:
    letters = set(s)
    best = 0
    for a in letters:
        for b in letters:
            if a == b:
                continue
            any_sum, with_b = 0, float("-inf")
            for c in s:
                if c == a:
                    any_sum += 1
                    with_b += 1
                elif c == b:
                    with_b = max(any_sum - 1, with_b - 1, -1)
                    any_sum = max(any_sum - 1, 0)
                best = max(best, with_b)
    return best
