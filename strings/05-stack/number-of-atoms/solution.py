import re
from collections import Counter

def count_of_atoms(formula: str) -> str:
    total, stack, number = Counter(), [1], 1
    tokens = re.findall(r"[A-Z][a-z]*|\d+|[()]", formula)
    for token in reversed(tokens):
        if token.isdigit():
            number = int(token)
        elif token == ")":
            stack.append(stack[-1] * number)
            number = 1
        elif token == "(":
            stack.pop()
        else:
            total[token] += stack[-1] * number
            number = 1
    return "".join(name + (str(total[name]) if total[name] > 1 else "") for name in sorted(total))
