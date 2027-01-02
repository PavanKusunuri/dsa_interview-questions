from collections import defaultdict

def max_number_of_families(n: int, reserved_seats: list[list[int]]) -> int:
    taken = defaultdict(int)
    for row, seat in reserved_seats:
        taken[row] |= 1 << seat
    left, middle, right = 0b0000111100, 0b0011110000, 0b1111000000
    total = 2 * (n - len(taken))
    for mask in taken.values():
        count = (not mask & left) + (not mask & right)
        total += count or int(not mask & middle)
    return total
