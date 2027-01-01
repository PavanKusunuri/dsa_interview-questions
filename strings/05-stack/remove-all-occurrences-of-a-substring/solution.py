def remove_occurrences(s: str, part: str) -> str:
    stack, target = [], list(part)
    for c in s:
        stack.append(c)
        if stack[-len(target):] == target:
            del stack[-len(target):]
    return "".join(stack)
