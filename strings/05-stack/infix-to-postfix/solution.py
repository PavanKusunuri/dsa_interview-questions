def infix_to_postfix(expression: str) -> str:
    precedence = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}
    output, stack = [], []
    for c in expression:
        if c == "(":
            stack.append(c)
        elif c == ")":
            while stack[-1] != "(":
                output.append(stack.pop())
            stack.pop()
        elif c in precedence:
            while stack and stack[-1] != "(" and (
                    precedence[stack[-1]] > precedence[c]
                    or (precedence[stack[-1]] == precedence[c] and c != "^")):
                output.append(stack.pop())
            stack.append(c)
        else:
            output.append(c)
    return "".join(output + stack[::-1])
