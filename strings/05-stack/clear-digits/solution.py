def clear_digits(s: str) -> str:
    stack: list[str] = []
    for c in s:
        if c.isdigit():
            stack.pop()
        else:
            stack.append(c)
    return "".join(stack)
