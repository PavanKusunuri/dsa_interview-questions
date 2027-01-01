def brace_expansion_ii(expression: str) -> list[str]:
    pos = 0

    def peek() -> str:
        return expression[pos] if pos < len(expression) else "}"

    def expr() -> set:
        nonlocal pos
        result = term()
        while peek() == ",":
            pos += 1
            result |= term()
        return result

    def term() -> set:
        nonlocal pos
        result = {""}
        while peek() not in ",}":
            if peek() == "{":
                pos += 1
                factor = expr()
            else:
                factor = {peek()}
            pos += 1
            result = {a + b for a in result for b in factor}
        return result

    return sorted(expr())
