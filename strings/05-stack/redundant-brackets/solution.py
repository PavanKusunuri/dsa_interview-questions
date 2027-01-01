def has_redundant_brackets(s: str) -> bool:
    stack = []
    for c in s:
        if c != ")":
            stack.append(c)
            continue
        has_operator = False
        while stack[-1] != "(":
            if stack.pop() in "+-*/":
                has_operator = True
        stack.pop()
        if not has_operator:
            return True
    return False
