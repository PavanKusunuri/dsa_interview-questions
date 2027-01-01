import re
from collections import Counter

def basic_calculator_iv(expression: str, evalvars: list[str], evalints: list[int]) -> list[str]:
    known = dict(zip(evalvars, evalints))
    tokens = re.findall(r"\d+|[a-z]+|[()+\-*]", expression)
    pos = 0

    def take() -> str:
        nonlocal pos
        pos += 1
        return tokens[pos - 1]

    def peek() -> str:
        return tokens[pos] if pos < len(tokens) else ")"

    def factor() -> Counter:
        token = take()
        if token == "(":
            value = expr()
            take()
            return value
        if token.isdigit():
            return Counter({(): int(token)})
        return Counter({(): known[token]}) if token in known else Counter({(token,): 1})

    def term() -> Counter:
        value = factor()
        while peek() == "*":
            take()
            other, product = factor(), Counter()
            for a, x in value.items():
                for b, y in other.items():
                    product[tuple(sorted(a + b))] += x * y
            value = product
        return value

    def expr() -> Counter:
        value = term()
        while peek() in ("+", "-"):
            sign = 1 if take() == "+" else -1
            for key, x in term().items():
                value[key] += sign * x
        return value

    result = expr()
    keys = sorted((k for k, v in result.items() if v), key=lambda k: (-len(k), k))
    return ["*".join([str(result[k]), *k]) for k in keys]
