def longest_valid_parentheses(s: str) -> int:
    stack, best = [-1], 0
    for i, c in enumerate(s):
        if c == "(":
            stack.append(i)
            continue
        stack.pop()
        if stack:
            best = max(best, i - stack[-1])
        else:
            stack.append(i)
    return best
