def find_rotate_steps(ring: str, key: str) -> int:
    n = len(ring)
    cost = {0: 0}
    for target in key:
        cost = {
            j: min(c + min(abs(i - j), n - abs(i - j)) for i, c in cost.items())
            for j, letter in enumerate(ring) if letter == target
        }
    return min(cost.values()) + len(key)
