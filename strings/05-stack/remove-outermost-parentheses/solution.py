def remove_outer_parentheses(s: str) -> str:
    result, depth = [], 0
    for c in s:
        if c == ")":
            depth -= 1
        if depth:
            result.append(c)
        if c == "(":
            depth += 1
    return "".join(result)
