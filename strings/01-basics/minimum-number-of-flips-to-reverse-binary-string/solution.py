def minimum_flips_to_reverse(n: int) -> int:
    bits = format(n, "b")
    return sum(a != b for a, b in zip(bits, bits[::-1]))
