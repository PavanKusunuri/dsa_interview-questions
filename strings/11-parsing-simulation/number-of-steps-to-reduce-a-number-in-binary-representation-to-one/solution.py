def num_steps(s: str) -> int:
    steps = carry = 0
    for bit in reversed(s[1:]):
        if int(bit) + carry == 1:
            steps += 2
            carry = 1
        else:
            steps += 1
    return steps + carry
