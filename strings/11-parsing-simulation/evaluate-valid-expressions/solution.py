def evaluate_expression(expression: str) -> int:
    i = 0

    def read() -> int:
        nonlocal i
        start = i
        if expression[i].isalpha():
            name = expression[i:i + 3]
            i += 4
            a = read()
            i += 1
            b = read()
            i += 1
            if name == "add":
                return a + b
            if name == "sub":
                return a - b
            if name == "mul":
                return a * b
            quotient = abs(a) // abs(b)
            return quotient if (a < 0) == (b < 0) else -quotient
        i += 1
        while i < len(expression) and expression[i].isdigit():
            i += 1
        return int(expression[start:i])

    return read()
