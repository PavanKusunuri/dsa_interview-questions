from itertools import permutations

def total_numbers(digits: list[int]) -> int:
    return len({100 * a + 10 * b + c for a, b, c in permutations(digits, 3) if a and c % 2 == 0})
