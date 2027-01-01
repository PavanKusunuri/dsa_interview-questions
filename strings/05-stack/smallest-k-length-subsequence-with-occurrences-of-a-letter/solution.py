def smallest_subsequence(s: str, k: int, letter: str, repetition: int) -> str:
    n, remaining = len(s), s.count(letter)
    stack: list[str] = []
    used = 0
    for i, c in enumerate(s):
        while stack and stack[-1] > c and len(stack) - 1 + n - i >= k:
            if stack[-1] == letter:
                if used + remaining <= repetition:
                    break
                used -= 1
            stack.pop()
        if len(stack) < k:
            if c == letter:
                stack.append(c)
                used += 1
            elif k - len(stack) > repetition - used:
                stack.append(c)
        if c == letter:
            remaining -= 1
    return "".join(stack)
