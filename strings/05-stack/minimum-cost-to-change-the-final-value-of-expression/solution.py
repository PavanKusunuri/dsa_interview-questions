def min_operations_to_flip(expression: str) -> int:
    def combine(a: tuple, b: tuple, op: str) -> tuple:
        switch_to_or = (a[0] + b[0], min(a[1], b[1]))
        switch_to_and = (min(a[0], b[0]), a[1] + b[1])
        keep, other = (switch_to_and, switch_to_or) if op == "&" else (switch_to_or, switch_to_and)
        return min(keep[0], other[0] + 1), min(keep[1], other[1] + 1)

    stack = [[None, None]]
    for c in expression:
        if c == "(":
            stack.append([None, None])
        elif c in "&|":
            stack[-1][1] = c
        else:
            if c == ")":
                value = stack.pop()[0]
            else:
                value = (0, 1) if c == "0" else (1, 0)
            left, op = stack[-1]
            stack[-1][0] = value if left is None else combine(left, value, op)
    return max(stack[0][0])
