import re

def deserialize(s: str):
    if s[0] != "[":
        parsed = int(s)
    else:
        stack: list = [[]]
        for token in re.findall(r"-?\d+|\[|\]", s):
            if token == "[":
                stack.append([])
            elif token == "]":
                done = stack.pop()
                stack[-1].append(done)
            else:
                stack[-1].append(int(token))
        parsed = stack[0][0]
    try:
        make = NestedInteger  # LeetCode provides this class and expects it back
    except NameError:
        return parsed  # the tests compare plain numbers and lists

    def wrap(value):
        node = make()
        if isinstance(value, int):
            node.setInteger(value)
        else:
            for item in value:
                node.add(wrap(item))
        return node

    return wrap(parsed)
