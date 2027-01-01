def at_most_n_given_digit_set(digits: list[str], n: int) -> int:
    s, d = str(n), len(digits)
    total = sum(d ** length for length in range(1, len(s)))
    for i, c in enumerate(s):
        total += sum(x < c for x in digits) * d ** (len(s) - i - 1)
        if c not in digits:
            return total
    return total + 1
