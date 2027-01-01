def evaluate_lisp(expression: str) -> int:
    tokens = expression.replace("(", " ( ").replace(")", " ) ").split()
    pos = 0

    def parse():
        nonlocal pos
        token = tokens[pos]
        pos += 1
        if token != "(":
            return token
        items = []
        while tokens[pos] != ")":
            items.append(parse())
        pos += 1
        return items

    def run(node, scope: dict) -> int:
        if isinstance(node, str):
            return scope[node] if node[0].isalpha() else int(node)
        if node[0] == "add":
            return run(node[1], scope) + run(node[2], scope)
        if node[0] == "mult":
            return run(node[1], scope) * run(node[2], scope)
        inner = dict(scope)
        for name, value in zip(node[1:-1:2], node[2:-1:2]):
            inner[name] = run(value, inner)
        return run(node[-1], inner)

    return run(parse(), {})
