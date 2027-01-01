def superpalindromes_in_range(left: str, right: str) -> int:
    low, high, count = int(left), int(right), 0
    for half in range(1, 100000):
        s = str(half)
        for root in (s + s[-2::-1], s + s[::-1]):
            square = int(root) ** 2
            if low <= square <= high and str(square) == str(square)[::-1]:
                count += 1
    return count
