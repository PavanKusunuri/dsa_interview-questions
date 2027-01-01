def parse_bool_expr(expression: str) -> bool:
    stack = []
    for c in expression:
        if c == ")":
            values = []
            while stack[-1] != "(":
                values.append(stack.pop() == "t")
            stack.pop()
            operator = stack.pop()
            if operator == "!":
                result = not values[0]
            elif operator == "&":
                result = all(values)
            else:
                result = any(values)
            stack.append("t" if result else "f")
        elif c != ",":
            stack.append(c)
    return stack[0] == "t"
