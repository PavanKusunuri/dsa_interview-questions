def remove_invalid_parentheses(s: str) -> list[str]:
    def valid(text: str) -> bool:
        depth = 0
        for c in text:
            depth += (c == "(") - (c == ")")
            if depth < 0:
                return False
        return depth == 0

    level = {s}
    while True:
        found = [t for t in level if valid(t)]
        if found:
            return found
        level = {t[:i] + t[i + 1:] for t in level for i in range(len(t)) if t[i] in "()"}
