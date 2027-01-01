def reverse_parentheses(s: str) -> str:
    stack = [[]]
    for c in s:
        if c == "(":
            stack.append([])
        elif c == ")":
            inner = stack.pop()
            stack[-1].extend(reversed(inner))
        else:
            stack[-1].append(c)
    return "".join(stack[0])
