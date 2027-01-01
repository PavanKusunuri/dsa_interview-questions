def shifting_letters_ii(s: str, shifts: list[list[int]]) -> str:
    diff = [0] * (len(s) + 1)
    for start, end, direction in shifts:
        step = 1 if direction else -1
        diff[start] += step
        diff[end + 1] -= step
    result, total = [], 0
    for c, d in zip(s, diff):
        total += d
        result.append(chr((ord(c) - ord("a") + total) % 26 + ord("a")))
    return "".join(result)
