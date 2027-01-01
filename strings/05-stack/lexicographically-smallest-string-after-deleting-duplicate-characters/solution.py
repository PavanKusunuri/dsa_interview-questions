from collections import Counter

def lex_smallest_after_deletion(s: str) -> str:
    count = Counter(s)
    stack: list[str] = []
    for c in s:
        while stack and stack[-1] > c and count[stack[-1]] > 1:
            count[stack.pop()] -= 1
        stack.append(c)
    while count[stack[-1]] > 1:
        count[stack.pop()] -= 1
    return "".join(stack)
