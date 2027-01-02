def minimum_flips(n: int) -> int:
    bits = format(n, "b")
    return sum(a != b for a, b in zip(bits, bits[::-1]))
