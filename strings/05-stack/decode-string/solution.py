def decode_string(s: str) -> str:
    stack, current, number = [], "", 0
    for c in s:
        if c.isdigit():
            number = number * 10 + int(c)
        elif c == "[":
            stack.append((current, number))
            current, number = "", 0
        elif c == "]":
            previous, times = stack.pop()
            current = previous + current * times
        else:
            current += c
    return current
