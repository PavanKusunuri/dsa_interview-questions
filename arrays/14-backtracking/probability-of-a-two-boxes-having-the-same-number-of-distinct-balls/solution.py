from math import comb

def get_probability(balls: list[int]) -> float:
    half = sum(balls) // 2

    def count(i, taken, difference):
        if i == len(balls):
            return 1 if taken == half and difference == 0 else 0
        total = 0
        for a in range(min(balls[i], half - taken) + 1):
            change = (a > 0) - (a < balls[i])
            total += comb(balls[i], a) * count(i + 1, taken + a, difference + change)
        return total

    return count(0, 0, 0) / comb(2 * half, half)
