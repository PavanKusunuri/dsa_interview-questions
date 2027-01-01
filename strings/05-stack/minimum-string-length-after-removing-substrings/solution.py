def min_length_after_removal(s: str) -> int:
    stack: list[str] = []
    for c in s:
        if stack and stack[-1] + c in ("AB", "CD"):
            stack.pop()
        else:
            stack.append(c)
    return len(stack)
