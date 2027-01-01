def max_operations_move_ones(s: str) -> int:
    ones = total = 0
    for i, c in enumerate(s):
        if c == "1":
            ones += 1
        elif i and s[i - 1] == "1":
            total += ones
    return total
