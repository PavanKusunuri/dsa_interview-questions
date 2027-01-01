from collections import deque

def final_string(s: str) -> str:
    text: deque = deque()
    backwards = False
    for c in s:
        if c == "i":
            backwards = not backwards
        elif backwards:
            text.appendleft(c)
        else:
            text.append(c)
    return "".join(reversed(text) if backwards else text)
