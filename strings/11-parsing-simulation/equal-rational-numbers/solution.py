from fractions import Fraction

def is_rational_equal(s: str, t: str) -> bool:
    def value(x: str) -> Fraction:
        integer, _, fraction = x.partition(".")
        fixed, _, repeat = fraction.partition("(")
        repeat = repeat.rstrip(")")
        scale = 10 ** len(fixed)
        total = Fraction(int(integer)) + Fraction(int(fixed or 0), scale)
        if repeat:
            total += Fraction(int(repeat), (10 ** len(repeat) - 1) * scale)
        return total

    return value(s) == value(t)
