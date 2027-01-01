from math import comb

def count_non_decreasing_numbers(l: str, r: str, b: int) -> int:
    def upto(x: int) -> int:
        digits = []
        while x:
            digits.append(x % b)
            x //= b
        digits.reverse()
        total, previous = 0, 0
        for i, digit in enumerate(digits):
            remaining = len(digits) - i - 1
            for d in range(previous, digit):
                total += comb(remaining + b - 1 - d, remaining)
            if digit < previous:
                return total
            previous = digit
        return total + 1

    return (upto(int(r)) - upto(int(l) - 1)) % (10**9 + 7)
