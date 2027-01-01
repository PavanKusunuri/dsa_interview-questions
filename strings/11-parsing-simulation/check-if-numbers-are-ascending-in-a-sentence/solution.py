def are_numbers_ascending(s: str) -> bool:
    numbers = [int(t) for t in s.split() if t.isdigit()]
    return all(a < b for a, b in zip(numbers, numbers[1:]))
