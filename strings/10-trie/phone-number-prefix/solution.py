def phone_prefix(numbers: list[str]) -> bool:
    ordered = sorted(numbers)
    return not any(b.startswith(a) for a, b in zip(ordered, ordered[1:]))
