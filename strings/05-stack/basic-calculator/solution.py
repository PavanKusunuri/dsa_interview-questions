def calculate(s: str) -> int:
    total, number, sign, stack = 0, 0, 1, []
    for c in s:
        if c.isdigit():
            number = number * 10 + int(c)
        elif c in "+-":
            total += sign * number
            number, sign = 0, 1 if c == "+" else -1
        elif c == "(":
            stack.append((total, sign))
            total, sign = 0, 1
        elif c == ")":
            total += sign * number
            number = 0
            previous, outer_sign = stack.pop()
            total = previous + outer_sign * total
    return total + sign * number
