from collections import Counter

def robot_with_string(s: str) -> str:
    remaining = Counter(s)
    stack, result, smallest = [], [], "a"
    for c in s:
        stack.append(c)
        remaining[c] -= 1
        while smallest < "z" and not remaining[smallest]:
            smallest = chr(ord(smallest) + 1)
        while stack and (stack[-1] <= smallest or not sum(remaining.values())):
            result.append(stack.pop())
    return "".join(result)
