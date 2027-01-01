def sum_game(num: str) -> bool:
    half = len(num) // 2
    diff = marks = 0
    for i, c in enumerate(num):
        sign = 1 if i < half else -1
        if c == "?":
            marks += sign
        else:
            diff += sign * int(c)
    return num.count("?") % 2 == 1 or 2 * diff != -9 * marks
