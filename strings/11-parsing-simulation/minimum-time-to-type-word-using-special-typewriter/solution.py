def min_time_to_type(word: str) -> int:
    position = total = 0
    for c in word:
        target = ord(c) - ord("a")
        step = abs(target - position)
        total += min(step, 26 - step) + 1
        position = target
    return total
