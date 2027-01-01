def min_flips(target: str) -> int:
    current, flips = "0", 0
    for c in target:
        if c != current:
            current, flips = c, flips + 1
    return flips
