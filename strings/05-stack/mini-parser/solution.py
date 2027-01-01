import re

def deserialize(s: str):
    if s[0] != "[":
        return int(s)
    stack: list = [[]]
    for token in re.findall(r"-?\d+|\[|\]", s):
        if token == "[":
            stack.append([])
        elif token == "]":
            done = stack.pop()
            stack[-1].append(done)
        else:
            stack[-1].append(int(token))
    return stack[0][0]
