def remove_b_and_ac(s: str) -> str:
    stack: list[str] = []
    for c in s:
        if c == "b":
            continue
        if c == "c" and stack and stack[-1] == "a":
            stack.pop()
        else:
            stack.append(c)
    return "".join(stack)
