def calculate_score(s: str) -> int:
    stacks: list[list[int]] = [[] for _ in range(26)]
    total = 0
    for i, c in enumerate(s):
        code = ord(c) - 97
        if stacks[25 - code]:
            total += i - stacks[25 - code].pop()
        else:
            stacks[code].append(i)
    return total
