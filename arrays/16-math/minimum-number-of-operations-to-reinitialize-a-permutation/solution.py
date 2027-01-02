def reinitialize_permutation(n: int) -> int:
    position, steps = 1, 0
    while True:
        position = position // 2 if position % 2 == 0 else n // 2 + (position - 1) // 2
        steps += 1
        if position == 1:
            return steps
