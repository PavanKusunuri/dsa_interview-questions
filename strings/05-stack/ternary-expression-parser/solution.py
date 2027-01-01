def parse_ternary(expression: str) -> str:
    stack = []
    for c in reversed(expression):
        if stack and stack[-1] == "?":
            stack.pop()
            first = stack.pop()
            stack.pop()
            second = stack.pop()
            stack.append(first if c == "T" else second)
        else:
            stack.append(c)
    return stack[0]
