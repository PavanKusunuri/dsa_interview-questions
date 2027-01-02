def calculate_time(keyboard: str, word: str) -> int:
    position = {c: i for i, c in enumerate(keyboard)}
    total = at = 0
    for c in word:
        total += abs(position[c] - at)
        at = position[c]
    return total
